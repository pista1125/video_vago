// Érettségi · Emelt szint · 12. Trigonometria · 12.5 Addíciós tételek (CSAK EMELT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/12-trigonometria/05-addicios-tetelek (theory.tsx, examples.tsx); weboldal-kulcs: e-addicios-tetelek.
// Épít a 12.2-re (egységkör, pótszögek, −α) és a 12.4-re (alapegyenletek). A hivatalos feladat (2026. okt. 1. b)) a párjában: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../abrak125.js és a 12.2 abrak122.js egységköre (cos: kék, sin: piros).
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../../02_egysegkor/abrak122');
const D = require('../abrak125');

const telj = (e) => ({ ...e, teljes: true });
const S2 = 'sin<sup>2</sup> α', C2 = 'cos<sup>2</sup> α', T2 = 'tg<sup>2</sup> α', n2 = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const g = V.ek(), gk = V.ek({ W: 600, H: 455, R: 168 }), PI = Math.PI;

const PAR = D.par(100, 35);
// ---- 6. dia: 75° = 45° + 30° ----
const a6 = g.forgas('a', 45, 75, 3, { elso: false });
const HET5 = g.svg([g.pont('p', 45, '45°', { lathato: true, szin: 'purple', iv: true }), a6.html, g.pont('p2', 45, '', { szin: 'purple' }), g.felirat('f', 75, { p: '75°', c: '0,26', s: '0,97', sh: 0.74 })]);
// ---- 8. dia: α + β a negyedekkel ----
const al = 180 - Math.asin(0.6) / V.RAD, be = Math.acos(5 / 13) / V.RAD;
const NEGY = gk.svg([gk.pont('a', al, 'α', { szin: 'green', lathato: true }), gk.pont('b', be, 'β', { szin: 'purple', lathato: true }), gk.allas('c', al + be, { nev: 'α + β', dn: [-2, 6] })]);
// ---- 14. dia: sin 2x és cos x ----
const EGY = D.pigraf({ H: 430, lo: -1.5, hi: 1.5, oszt: [[PI / 2, 'π/2', -28, 26], [PI, 'π', 20, 26], [3 * PI / 2, '3π/2', -42, -24], [2 * PI, '2π', 0, -26]], gorbek: [{ k: 's', f: (x) => Math.sin(2 * x), szin: 'blue', nev: 'sin 2x', nx: 3.95, ny: 1.2 }, { k: 'c', f: Math.cos, szin: 'red', nev: 'cos x', nx: 5.75, ny: 1.12 }],
  pont: [{ k: 'n', x: PI / 2, y: 0, szin: 'amber' }, { k: 'n', x: 3 * PI / 2, y: 0, szin: 'amber' },
    { k: 'm', x: PI / 6, y: Math.sqrt(3) / 2, szin: 'green', nev: 'π/6', d: [0, -42] }, { k: 'm', x: 5 * PI / 6, y: -Math.sqrt(3) / 2, szin: 'green', nev: '5π/6', d: [0, 44] }] });
// ---- 15. dia: sin x = 1/2 vagy 1 ----
const KOR15 = gk.svg([gk.szak('v', [-1, 0.5], [1, 0.5], { szagg: true, szin: 'amber' }), gk.pont('p1', 30, 'π/6', { szin: 'green' }), gk.pont('p2', 150, '5π/6', { szin: 'green' }), gk.pont('p3', 90, 'π/2', { szin: 'purple', dn: [40, 4] })], { egy: false, xy: false });
// ---- 16. dia: sin x + cos x ----
const OSSZ = D.pigraf({ lo: -1.8, hi: 1.95, oszt: [[PI / 2, 'π/2', -28, 26], [PI, 'π', 18, -26], [3 * PI / 2, '3π/2', -30, -26], [2 * PI, '2π', 0, -26]], gorbek: [{ k: 's', f: Math.sin, szin: 'red', w: 4, nev: 'sin x', nx: 2.55, ny: 0.92 }, { k: 'c', f: Math.cos, szin: 'blue', w: 4, nev: 'cos x', nx: 4.7, ny: 0.62 }, { k: 'o', f: (x) => Math.sin(x) + Math.cos(x), szin: 'purple', w: 8 }],
  vonal: [{ k: 'm', y: Math.SQRT2, nev: '√2', szin: 'green' }, { k: 'm', y: -Math.SQRT2, nev: '−√2', szin: 'green', dy: 22 }], pont: [{ k: 'h', x: PI / 4, y: Math.SQRT2, szin: 'green', nev: 'π/4', d: [0, -26] }] });

const O3 = '1.1fr 1.2fr 1fr';
module.exports = {
  id: 'erettsegi_12_5_emelt_addicios_tetelek',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Addíciós tételek',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az addíciós tételek jönnek: mi történik, ha két szöget összeadsz a szinuszon belül.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mennyi pontosan a szinusz 75 fok, számológép nélkül? Segítek: a 75 az 45 meg 30. De vigyázz, a két szinuszt nem elég összeadni!',
      show: [{ t: 'iras', text: 'sin 75° = ?', at: 0.15 }, { t: 'jel', text: '?', at: 0.45 }] },
    { say: 'A pontos értéket, gyökökkel, a videóban megkapod.',
      show: { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 } },
    { say: 'A témák: az összeg és a különbség képletei bizonyítással, a kétszeres szög, az egyenletek, és egy trükk, amellyel két hullámból egy lesz.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'α + β és α − β képletei', szo: 'képletei' }, { html: 'A kétszeres szög', szo: 'kétszeres' },
        { html: 'Egyenletek', szo: 'egyenletek' }, { html: 'Két hullámból egy', szo: 'hullámból' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.5', title: 'Addíciós tételek', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ez a téma csak az emelt szintű érettségin szerepel. A képletek benne vannak a függvénytáblázatban, tehát nem a magolás a feladat, hanem a felismerés.',
        show: kiemelt('purple', 'Csak emelt szint', 'A képletek a függvénytáblázatban megvannak – neked <b>fel kell ismerned</b>, mikor kellenek.') },
      { say: 'A leggyakoribb helyzet egy egyenlet, amelyben x és 2x is szerepel. Ilyen volt 2026 októberében az első feladat b) része, 7 pontért.', show: sor('blue', '1', 'egyenlet, amelyben <b>x és 2x</b> is van (2026. okt. 1. b), 7 pont)') },
      { say: 'Kérhetnek pontos értéket, azonosságot vagy egy függvény legnagyobb értékét.', show: sor('green', '2', 'pontos érték, azonosság igazolása, szélsőérték') },
      { say: 'A szóbelin pedig a tétel bizonyítása is előkerülhet. Mindjárt végigmegyünk rajta.', show: sor('amber', '3', 'szóbeli: a tétel bizonyítása') },
    ] },
    // 3
    { kicker: 'A probléma', title: 'A szinusz nem bontható szét', steps: [
      { say: 'Rakjuk egymásra a szinusz 30 fokot és a szinusz 60 fokot! Az egyik egy ketted, a másik gyök 3 per 2.',
        show: [GR('o', D.oszlop(), 'oszlopok: sin 30° és sin 60° egymáson, mellette sin 90°', 560), cs('o', { mutat: ['a', 'b', 'b2'] }), sor('blue', '1', `sin 30° + sin 60° = ${tort('1 + √3', 2)} ≈ 1,37`)] },
      { say: 'A 30 meg 60 az 90 fok, annak a szinusza viszont csak 1.', show: [cs('o', { mutat: ['c'] }), sor('green', '2', 'sin(30° + 60°) = sin 90° = <b>1</b>')] },
      { say: 'A kettő nem egyenlő. Ráadásul 1-nél nagyobb szinusz nem is létezik!', show: [cs('o', { mutat: ['v'] }), eredmeny('sin(α + β) ≠ sin α + sin β')] },
      { say: 'Az addíciós tételek azt mondják meg, mi áll helyette: hogyan kapod meg az összeg szögfüggvényét a két szög szögfüggvényeiből.', show: jegyzet('A zárójel itt nem szorzás: a szinusz egy <b>függvény</b>!') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A kulcstétel: cos(α − β)', steps: [
      { say: 'Vegyél fel az egységkörön két pontot! P az alfa szöghöz tartozik, Q a bétához. A koordinátáik a koszinusz és a szinusz.',
        show: [GR('p', PAR.svg, 'egységkör, P és Q pont, az OPQ háromszög elfordul', 620), sor('blue', '1', 'P(cos α; sin α),   Q(cos β; sin β)')] },
      { say: 'Írd fel a P, Q távolság négyzetét! A négyzetes tagokból kétszer jön ki 1, marad a két szorzat.', show: [cs('p', { mutat: ['hur'] }), sor('red', '2', `PQ² = ${n2('(cos α − cos β)')} + ${n2('(sin α − sin β)')}\n= 2 − 2(cos α cos β + sin α sin β)`)] },
      { say: 'Most fordítsd el az egész háromszöget úgy, hogy Q az 1; 0 pontba kerüljön! P szöge ekkor alfa mínusz béta.',
        show: [cs('p', { rejt: ['n1', 'sz', 'hur'] }), cs('p', { mutat: [...PAR.keys, 'n2'], leir: 'a háromszög elfordul, Q az (1; 0) pontba kerül' }), sor('purple', '3', `P′Q′² = ${n2('(cos(α − β) − 1)')} + sin<sup>2</sup>(α − β)\n= 2 − 2 cos(α − β)`)] },
      { say: 'A forgatás nem változtat a távolságon, tehát a két kifejezés egyenlő. Készen is vagyunk!', show: telj(eredmeny('cos(α − β) = cos α · cos β + sin α · sin β')) },
      { say: 'Sehol nem használtuk, hogy hegyesszögekről van szó. A tétel minden valós alfára és bétára igaz.', show: telj(jegyzet('Minden valós α, β szögre igaz – ezt a szóbelin is mondd ki!')) },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'A többi három már ajándék', steps: [
      { say: 'Írj béta helyére mínusz bétát! A koszinusz páros, a szinusz páratlan, ezért csak a második tag előjele változik.',
        show: sor('blue', '1', 'β helyett −β:      cos(α + β) = cos α cos β <b>−</b> sin α sin β') },
      { say: 'A szinuszhoz a pótszöget használjuk: szinusz alfa plusz béta egyenlő koszinusz 90 fok mínusz alfa, mínusz béta.',
        show: sor('purple', '2', 'sin(α + β) = cos((90° − α) − β) = cos(90° − α) cos β + sin(90° − α) sin β') },
      { say: 'A koszinusz 90 mínusz alfa az szinusz alfa, a szinusz 90 mínusz alfa az koszinusz alfa. Megvan a szinusz képlete is.',
        show: sor('red', '3', 'sin(α + β) = sin α cos β <b>+</b> cos α sin β') },
      { say: 'És végül itt is béta helyére mínusz béta.', show: sor('red', '4', 'sin(α − β) = sin α cos β <b>−</b> cos α sin β') },
      { say: 'Így jegyezd meg! A szinusz vegyes párokat szoroz, és megtartja az előjelet. A koszinusz egyformákat szoroz, és megfordítja az előjelet.',
        show: kiemelt('purple', 'Így jegyezd meg!', '<b>sin</b>: vegyes párok (sin · cos), az előjel <b>marad</b>\n<b>cos</b>: egyforma párok, az előjel <b>megfordul</b>') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: sin 75°', steps: [
      { say: 'És itt a videó eleji kérdés! A 75 fok az 45 meg 30. Fordulj el 45 fokot, aztán még 30-at!',
        show: [GR('a', HET5, 'egységkör, a sugár 45 fokról 75 fokra fordul'), cs('a', { mutat: [...a6.keys, 'p2', 'f'], leir: 'a sugár 45 fokról 75 fokra fordul' }), sor('blue', '1', 'sin 75° = sin(45° + 30°)')] },
      { say: 'Vegyes párok, plusz jellel: szinusz 45 szorozva koszinusz 30, plusz koszinusz 45 szorozva szinusz 30.', show: sor('purple', '2', 'sin 45° · cos 30° + cos 45° · sin 30°') },
      { say: 'Beírva a nevezetes értékeket: gyök 2 per 2 szorozva gyök 3 per 2, plusz gyök 2 per 2 szorozva egy ketted.', show: sor('purple', '3', `${tort('√2', 2)} · ${tort('√3', 2)} + ${tort('√2', 2)} · ${tort(1, 2)}`) },
      { say: 'Az eredmény gyök 6 plusz gyök 2, az egész per 4.', show: valasz(`sin 75° = <b>${tort('√6 + √2', 4)}</b>`) },
      { say: 'Ez körülbelül 0,966. Nem nagyobb 1-nél, és a 75 fokos pont tényleg majdnem a kör tetején van. Ha a két szinuszt adtad volna össze, 1,21 jött volna ki, ami lehetetlen.',
        show: telj(ELL(`≈ 0,966 &lt; 1 ✓      (sin 45° + sin 30° ≈ 1,21 – ilyen szinusz nincs!)`)) },
    ] },
    // 7
    { kicker: 'Alkalmazás', title: 'Olvasd visszafelé is!', steps: [
      { say: 'A vizsgán sokszor a hosszú alakot kapod, és neked kell összecsomagolnod. Mennyi szinusz 70 koszinusz 25, mínusz koszinusz 70 szinusz 25?',
        show: sor('blue', '❓', 'sin 70° · cos 25° − cos 70° · sin 25°') },
      { say: 'Vegyes párok, tehát szinusz. Az előjel marad, tehát különbség. Ez a szinusz 70 mínusz 25, vagyis szinusz 45 fok.', show: sor('green', '1', `vegyes ⟶ sin,   mínusz marad:      sin(70° − 25°) = sin 45° = <b>${tort('√2', 2)}</b>`) },
      { say: 'A következő: koszinusz 50 koszinusz 10, mínusz szinusz 50 szinusz 10.', show: sor('blue', '❓', 'cos 50° · cos 10° − sin 50° · sin 10°') },
      { say: 'Egyforma párok, tehát koszinusz. Az előjel megfordul, tehát a mínuszból összeg lesz: koszinusz 60 fok, egy ketted.', show: sor('green', '2', `egyforma ⟶ cos,   a mínuszból plusz:      cos(50° + 10°) = cos 60° = <b>${tort(1, 2)}</b>`) },
      { say: 'A tipikus hiba: a második kifejezésből koszinusz 40 fokot csinálsz. A koszinusznál fordul az előjel!', show: jegyzet('cos · cos <b>−</b> sin · sin = cos(α <b>+</b> β),   nem cos(α − β)!') },
    ] },
    // 8
    { kicker: 'Alkalmazás', title: 'Két adott szög összege', steps: [
      { say: 'Szinusz alfa három ötöd, alfa tompaszög. Koszinusz béta 5 tizenharmad, béta hegyesszög. Mennyi szinusz és koszinusz alfa plusz béta?',
        show: [GR('n', NEGY, 'egységkör, alfa, béta és az összegük', 600), sor('blue', '❓', `sin α = ${tort(3, 5)} (tompaszög),   cos β = ${tort(5, 13)} (hegyes)`)] },
      { say: 'Először a hiányzók! Alfa a második negyedben van, ezért a koszinusza mínusz négy ötöd. Ezt a mínuszt felejtik el a legtöbben! Béta szinusza plusz 12 tizenharmad.', show: sor('purple', '1', `cos α = <b>−</b>${tort(4, 5)},      sin β = ${tort(12, 13)}`) },
      { say: 'A szinusz: három ötöd szorozva 5 tizenharmad, mínusz négy ötöd szorozva 12 tizenharmad. 15 mínusz 48 per 65.', show: sor('red', '2', `sin(α + β) = ${tort('15 − 48', 65)} = <b>−${tort(33, 65)}</b>`) },
      { say: 'A koszinusz: mínusz 20 mínusz 36, per 65.', show: sor('blue', '3', `cos(α + β) = ${tort('−20 − 36', 65)} = <b>−${tort(56, 65)}</b>`) },
      { say: 'Mindkettő negatív, tehát az összeg a harmadik negyedben van.', show: [cs('n', { mutat: ['c'] }), telj(ELL('33² + 56² = 4225 = 65² ✓      mindkettő negatív ⟶ III. negyed ✓'))] },
    ] },
    // 9
    { kicker: 'Tangens', title: 'A tangens képlete', steps: [
      { say: 'A tangens a szinusz és a koszinusz hányadosa. Oszd el a számlálót és a nevezőt is koszinusz alfa szorozva koszinusz bétával!',
        show: sor('blue', '1', `tg(α + β) = ${tort('sin α cos β + cos α sin β', 'cos α cos β − sin α sin β')}      ( : cos α cos β )`) },
      { say: 'Minden tagból tangens vagy 1 lesz. A számlálóban a két tangens összege, a nevezőben 1 mínusz a szorzatuk.', show: eredmeny(`tg(α + β) = ${tort('tg α + tg β', '1 − tg α · tg β')}`) },
      { say: 'A különbségnél mindkét előjel megfordul.', show: sor('purple', '2', `tg(α − β) = ${tort('tg α − tg β', '1 + tg α · tg β')}`) },
      { say: 'Példa: a tangens 75 fok. 1 plusz gyök 3 per 3, osztva 1 mínusz gyök 3 per 3-mal. Bővítés és gyöktelenítés után 2 plusz gyök 3, körülbelül 3,73.',
        show: sor('green', '3', `tg 75° = ${tort('1 + √3/3', '1 − √3/3')} = ${tort('3 + √3', '3 − √3')} = ${tort('(3 + √3)<sup>2</sup>', 6)} = <b>2 + √3</b> ≈ 3,73`) },
      { say: 'A kikötés: a két tangens is létezzen, és az összegé is. Ha a tangensek szorzata 1, a nevező nulla, az összeg derékszög: ott nincs tangens.', show: jegyzet('Kikötés: α, β és α + β sem lehet 90° + k · 180°   (tg α · tg β ≠ 1)') },
    ] },
    // 10
    { kicker: 'Kétszeres szög', title: 'A kétszeres szög szinusza', steps: [
      { say: 'Mi van, ha béta egyenlő alfával? Akkor a szinusz képletében kétszer ugyanaz a tag áll: 2 szinusz alfa koszinusz alfa.',
        show: [GR('s', D.szelt(34), 'egyenlő szárú háromszög, szárszöge 2 alfa, szárai 1 egység', 560), eredmeny('sin 2α = 2 sin α · cos α')] },
      { say: 'Nézd meg ezt a háromszögön is! A szárai 1 egység, a szárszöge 2 alfa. A területe két oldal és a közbezárt szög szinusza: egy ketted szinusz 2 alfa.', show: sor('blue', '1', `T = ${tort('1 · 1 · sin 2α', 2)}`) },
      { say: 'Most húzd be a magasságot! Az alap 2-szer szinusz alfa, a magasság koszinusz alfa. A terület szinusz alfa koszinusz alfa.', show: [cs('s', { mutat: ['m', 'b'], rejt: ['sz2'] }), sor('purple', '2', `T = ${tort('2 sin α · cos α', 2)}`)] },
      { say: 'Ugyanaz a háromszög, ugyanaz a terület. Ezért egyenlő a kettő!', show: jegyzet('sin 2α ≠ 2 sin α – kell a <b>cos α</b> is!') },
      { say: 'A tangens kétszeres szögének képlete pedig: 2 tangens alfa per 1 mínusz tangens négyzet alfa.', show: telj(sor('green', '3', `tg 2α = ${tort('2 tg α', `1 − ${T2}`)}      (ha tg α és tg 2α is létezik)`)) },
    ] },
    // 11
    { kicker: 'Kétszeres szög', title: 'A cos 2α három alakja', steps: [
      { say: 'A koszinusz képletéből béta egyenlő alfával koszinusz négyzet mínusz szinusz négyzet lesz.', show: eredmeny(`cos 2α = ${C2} − ${S2}`) },
      { say: 'De a szinusz négyzet az 1 mínusz koszinusz négyzet. Ha ezt beírod, csak koszinusz marad. Fordítva pedig csak szinusz. Három alak, ugyanaz az érték. Melyiket válaszd?',
        show: fej(['ha mellette ez áll', 'ezt az alakot írd', 'miért?'], O3) },
      { say: 'Ha az egyenletben koszinusz x van, a 2 koszinusz négyzet mínusz 1 a jó.', show: tabla(['cos α', `2 ${C2} − 1`, 'csak cos marad'], O3) },
      { say: 'Ha szinusz x van, az 1 mínusz 2 szinusz négyzet.', show: tabla(['sin α', `1 − 2 ${S2}`, 'csak sin marad'], O3) },
      { say: 'Ha pedig szorzat vagy egyszerűsítés kell, akkor az eredeti alak, mert az két négyzet különbsége.', show: tabla(['cos α ± sin α', `${C2} − ${S2}`, 'szorzattá bontható'], O3) },
      { say: 'Megfordítva is hasznos: a négyzetből így lesz első fokú kifejezés. Ezt az integrálásnál is használjuk.', show: sor('purple', '↺', `${C2} = ${tort('1 + cos 2α', 2)}            ${S2} = ${tort('1 − cos 2α', 2)}`) },
    ] },
    // 12
    { kicker: 'Azonosságok', title: 'Kifejezés egyszerűsítése', steps: [
      { say: 'Négy átalakítást érdemes kívülről felismerni. 1 plusz koszinusz 2 alfa, az 2 koszinusz négyzet. 1 mínusz koszinusz 2 alfa, az 2 szinusz négyzet.', show: sor('blue', '1', `1 + cos 2α = 2 ${C2}            1 − cos 2α = 2 ${S2}`) },
      { say: '1 plusz szinusz 2 alfa pedig teljes négyzet: szinusz plusz koszinusz a négyzeten. Mínusszal ugyanígy.', show: sor('purple', '2', `1 ± sin 2α = ${n2('(sin α ± cos α)')}`) },
      { say: 'Egyszerűsítsük: koszinusz 2x per koszinusz x plusz szinusz x! A nevezőben összeg áll, ezért a szorzattá bontható alak kell.', show: sor('green', '3', `${tort('cos 2x', 'cos x + sin x')} = ${tort('(cos x − sin x)(cos x + sin x)', 'cos x + sin x')} = <b>cos x − sin x</b>`) },
      { say: 'És a kikötés! A nevező akkor nulla, ha szinusz x egyenlő mínusz koszinusz x, vagyis a tangens mínusz 1. Tehát x nem lehet mínusz pí negyed plusz k pí.', show: sor('red', '!', `cos x + sin x ≠ 0   ⟶   tg x ≠ −1   ⟶   x ≠ −${tort('π', 4)} + kπ   (k ∈ ℤ)`) },
      { say: 'Azonosság igazolásánál a bonyolultabb oldalból indulj, és alakítsd addig, amíg a másikat kapod! Ne kezeld egyenletként.', show: jegyzet('Igazolás: bal oldal = … = jobb oldal. A bizonyítandóból <b>ne</b> indulj ki!') },
    ] },
    // 13
    { kicker: 'Egyenletek', title: 'Ne veszíts gyököt!', steps: [
      { say: 'Oldjuk meg a 0; 2 pí zárt intervallumon: szinusz 2x egyenlő koszinusz x! Előbb írd át a 2x-et x-re!',
        show: [GR('e', EGY, 'a szinusz 2x és a koszinusz x grafikonja, négy metszésponttal'), cs('e', { mutat: ['s', 'c'] }), sor('blue', '1', '2 sin x · cos x = cos x')] },
      { say: 'Csábító osztani koszinusz x-szel. Ne tedd! Rendezz nullára, és emelj ki!', show: sor('purple', '2', 'cos x · (2 sin x − 1) = 0') },
      { say: 'Az egyik eset: koszinusz x nulla. Ez pí ketted és 3 pí ketted.', show: [cs('e', { mutat: ['n'] }), sor('amber', '3', 'cos x = 0:   x = π/2,  3π/2')] },
      { say: 'A másik: szinusz x egy ketted. Ez pí hatod és 5 pí hatod.', show: [cs('e', { mutat: ['m'] }), sor('green', '4', 'sin x = 1/2:   x = π/6,  5π/6')] },
      { say: 'Négy megoldás van, a grafikon is négy metszéspontot mutat. Ha osztottál volna, a két sárga pont elveszik!', show: telj(valasz(`x = <b>${tort('π', 6)};  ${tort('π', 2)};  ${tort('5π', 6)};  ${tort('3π', 2)}</b>`)) },
      { say: 'Szabály: ismeretlent tartalmazó kifejezéssel csak akkor ossz, ha biztosan nem nulla!', show: telj(jegyzet('Osztás helyett: nullára rendezés és <b>kiemelés</b>!')) },
    ] },
    // 14
    { kicker: 'Egyenletek', title: 'Másodfokúra vezető egyenlet', steps: [
      { say: 'Oldjuk meg a valós számok halmazán: koszinusz 2x plusz 3 szinusz x egyenlő 2! Szinusz van mellette, tehát az 1 mínusz 2 szinusz négyzet alak kell.',
        show: [GR('k', KOR15, 'egységkör, három pont: 30, 90 és 150 fok', 600), sor('blue', '1', '1 − 2 sin<sup>2</sup> x + 3 sin x = 2')] },
      { say: 'Rendezve szinusz x-ben másodfokú egyenlet: 2 szinusz négyzet mínusz 3 szinusz plusz 1 egyenlő nulla.', show: sor('purple', '2', '2 sin<sup>2</sup> x − 3 sin x + 1 = 0') },
      { say: 'A megoldóképletből szinusz x egy ketted vagy 1. Mindkettő mínusz 1 és 1 között van, tehát jó.', show: sor('purple', '3', 'sin x = 1/2   vagy   sin x = 1') },
      { say: 'Egy ketted magasan két pont van: pí hatod és 5 pí hatod.', show: [cs('k', { mutat: ['v', 'p1', 'p2'] }), sor('green', '4', 'x = π/6 + 2kπ,   x = 5π/6 + 2kπ')] },
      { say: 'Az 1 pedig csak a kör tetején: pí ketted. A k egész szám.', show: [cs('k', { mutat: ['p3'] }), sor('purple', '5', 'x = π/2 + 2kπ   (k ∈ ℤ)')] },
      { say: 'Ellenőrzés pí hatodra: koszinusz 60 fok az egy ketted, plusz 3-szor egy ketted, az 2.', show: telj(ELL(`x = ${tort('π', 6)}:   ${tort(1, 2)} + 3 · ${tort(1, 2)} = 2 ✓      x = ${tort('π', 2)}:   −1 + 3 = 2 ✓`)) },
    ] },
    // 15
    { kicker: 'Segédszög', title: 'Két hullámból egy', steps: [
      { say: 'Mennyi a szinusz x plusz koszinusz x legnagyobb értéke? Nem 2, mert a kettő nem egyszerre éri el az 1-et! Az összegük megint egy hullám.',
        show: [GR('h', OSSZ, 'a szinusz, a koszinusz és az összegük grafikonja'), cs('h', { mutat: ['s', 'c', 'o'] }), sor('blue', '❓', 'sin x + cos x   legnagyobb értéke?')] },
      { say: 'Emelj ki gyök 2-t! A zárójelben mindkét szorzó gyök 2 per 2, vagyis a 45 fok koszinusza és szinusza.', show: sor('purple', '1', `√2 · (sin x · ${tort('√2', 2)} + cos x · ${tort('√2', 2)})`) },
      { say: 'Ez vegyes pár, plusz jellel: szinusz x plusz pí negyed. A maximum tehát gyök 2, a minimum mínusz gyök 2. Ezt ígértem a 12.2-es videóban!', show: [cs('h', { mutat: ['m', 'h'] }), eredmeny(`= √2 · sin(x + ${tort('π', 4)})`)] },
      { say: 'Ellenőrzés: pí negyednél mindkettő gyök 2 per 2, az összegük tényleg gyök 2, körülbelül 1,41.', show: telj(ELL(`x = ${tort('π', 4)}:   ${tort('√2', 2)} + ${tort('√2', 2)} = √2 ≈ 1,41 ✓`)) },
    ] },
    // 16
    { kicker: 'Segédszög', title: 'A módszer általában', steps: [
      { say: 'Ugyanez megy bármilyen a szinusz x plusz b koszinusz x összeggel. Rajzolj egy derékszögű háromszöget a és b befogóval! Az átfogója R, a szöge fí. Ha a és b pozitív, ez a segédszög.',
        show: [GR('r', D.seged(), 'derékszögű háromszög a és b befogóval, R átfogóval, fí szöggel', 416), sor('blue', '1', 'R = √(a² + b²)')] },
      { say: 'A koszinusz fí a per R, a szinusz fí b per R. Emeld ki R-et, és ott a szinusz addíciós képlete!', show: sor('purple', '2', `cos φ = ${tort('a', 'R')},   sin φ = ${tort('b', 'R')}`) },
      { say: 'Az összeg tehát R-szer szinusz x plusz fí. Az értékei mínusz R és R között vannak.', show: eredmeny('a sin x + b cos x = R · sin(x + φ)') },
      { say: 'Például gyök 3 szinusz x plusz koszinusz x: az R gyök alatt 3 plusz 1, az 2, a segédszög pedig 30 fok.', show: sor('green', '3', `√3 sin x + cos x = 2 sin(x + ${tort('π', 6)})`) },
      { say: 'Vagy a 3 szinusz x plusz 4 koszinusz x legnagyobb értéke 5. Ezért ez az összeg soha nem lehet 6: az az egyenlet megoldhatatlan.', show: telj(sor('amber', '4', '3 sin x + 4 cos x:   R = 5   ⟶   soha nem lehet 6')) },
      { say: 'Vigyázz: a segédszöghöz a szinuszt és a koszinuszt is nézd meg! Ha a vagy b negatív, fí másik negyedbe kerül.', show: telj(jegyzet('Negatív a vagy b esetén φ <b>negyedét</b> a két előjel adja meg!')) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Mennyi szinusz 20 koszinusz 40 plusz koszinusz 20 szinusz 40? b) Koszinusz alfa mínusz 5 tizenharmad, harmadik negyed. Mennyi szinusz 2 alfa és koszinusz 2 alfa? c) Oldd meg a 0; 2 pí zárt intervallumon: szinusz 2x egyenlő szinusz x! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  sin 20° · cos 40° + cos 20° · sin 40° = ?\nb)  cos α = −5/13,   180° &lt; α &lt; 270°:   sin 2α = ?   cos 2α = ?\nc)  sin 2x = sin x,   x ∈ [0; 2π]' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben vegyes pár, plusz: szinusz 60 fok, gyök 3 per 2.', show: sor('blue', 'a', 'sin 60° = <b>√3/2</b>') },
      { say: 'A b) részben a szinusz mínusz 12 tizenharmad. Két mínusz szorzata plusz: szinusz 2 alfa 120 per 169, koszinusz 2 alfa mínusz 119 per 169.',
        show: sor('purple', 'b', 'sin α = −12/13:   sin 2α = <b>120/169</b>,   cos 2α = 2 · 25/169 − 1 = <b>−119/169</b>') },
      { say: 'A c) részben szinusz x-et emelsz ki. Szinusz x nulla: 0, pí, 2 pí. Koszinusz x egy ketted: pí harmad és 5 pí harmad.', show: sor('green', 'c', `sin x · (2 cos x − 1) = 0   ⟶   x = <b>0;  π/3;  π;  5π/3;  2π</b>`) },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A szinusz vegyes párokat szoroz, és tartja az előjelet. A koszinusz egyformákat, és megfordítja.', show: sor('blue', '1', 'sin(α ± β) = sin α cos β ± cos α sin β\ncos(α ± β) = cos α cos β ∓ sin α sin β') },
      { say: 'A kétszeres szög ennek a speciális esete. A koszinusz 2 alfának három alakja van, a mellette álló függvény dönt.', show: sor('purple', '2', `sin 2α = 2 sin α cos α;      cos 2α = ${C2} − ${S2} = 2 ${C2} − 1 = 1 − 2 ${S2}`) },
      { say: 'Egyenletnél előbb a 2x-et írd át x-re, aztán nullára rendezés és kiemelés. Osztani tilos!', show: sor('green', '3', 'egyenlet: 2x ⟶ x,   nullára rendezés,   <b>kiemelés</b> (nem osztás!)') },
      { say: 'Két hullám összege egyetlen hullám, az amplitúdója gyök alatt a négyzet plusz b négyzet.', show: sor('amber', '4', 'a sin x + b cos x legnagyobb értéke √(a² + b²)') },
      { say: 'A következő videóban feladatokat oldunk meg, köztük a 2026 októberi érettségi egyenletét. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
