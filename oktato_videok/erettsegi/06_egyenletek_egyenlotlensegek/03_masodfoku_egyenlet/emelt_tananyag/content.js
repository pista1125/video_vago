// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3 Másodfokú egyenlet, Viète-formulák · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/03-masodfoku-egyenlet (theory.tsx, emelt részek; examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Fő cél: a megoldóképlet levezetése teljes négyzettel és a Viète-formulák bizonyítása (szóbeli tétel), visszavezethető egyenletek,
// szimmetrikus kifejezések, paraméteres egyenletek (a(p) = 0 eset, gyökök előjele). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const X12 = 'x<sub>1,2</sub>', GY2 = '√   (két előjel: ±)', B2A = tort('b', '2a');
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// ---- Számegyenes a feltételrendszerhez: √3 < m < 2 ----
//   kulcsok: r1 (D > 0: m < 2), r2 (P = szorzat > 0), r3 (S = összeg > 0), r4 (a metszet)
const SU = 200, SX = 630, SY = [60, 140, 220, 320];
const SXp = (m) => SX + m * SU;
const nyitott = (m, y, c) => `<circle cx="${SXp(m)}" cy="${y}" r="11" fill="#fff" stroke="${c}" stroke-width="5"/>`;
const sav = (a, b, y, c) => A.huz(`M${SXp(a)} ${y}H${SXp(b)}`, c, 12);
const S3 = Math.sqrt(3);
const SZAMEGYENES = A.svg(1200, 400,
  [0, 1, 2, 3].map((i) => A.huz(`M${SXp(-2.2)} ${SY[i]}H${SXp(2.6)}`, '#c3cde6', 3)).join('')
  + [[-S3, '−√3'], [0, '0'], [1, '1'], [S3, '√3'], [2, '2']].map(([m, t]) => A.huz(`M${SXp(m)} 30V${SY[3] + 16}`, '#dfe5f3', 2, 'stroke-dasharray="6 8"') + A.tx(SXp(m), SY[3] + 48, t, 30, { c: '#5a6788' })).join('')
  + A.resz('r1', sav(-2.2, 2, SY[0], A.TON.blue) + nyitott(2, SY[0], A.TON.blue) + A.tx(10, SY[0], 'D &gt; 0', 32, { a: 'start', c: A.TON.blue }), true)
  + A.resz('r2', sav(-2.2, -S3, SY[1], A.TON.purple) + sav(S3, 2.6, SY[1], A.TON.purple) + nyitott(-S3, SY[1], A.TON.purple) + nyitott(S3, SY[1], A.TON.purple)
    + A.tx(10, SY[1], 'P &gt; 0', 32, { a: 'start', c: A.TON.purple }), true)
  + A.resz('r3', sav(1, 2.6, SY[2], A.TON.amber) + nyitott(1, SY[2], A.TON.amber) + A.tx(10, SY[2], 'S &gt; 0', 32, { a: 'start', c: A.TON.amber }), true)
  + A.resz('r4', sav(S3, 2, SY[3], A.TON.green) + nyitott(S3, SY[3], A.TON.green) + nyitott(2, SY[3], A.TON.green) + A.tx(10, SY[3], 'mind a három', 32, { a: 'start', c: A.TON.green }), true), 900);

module.exports = {
  id: 'erettsegi_6_3_emelt_masodfoku_egyenlet',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlet emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a másodfokú egyenlet emelt szintű videója. A középszintű megoldóképletre és a Viète-formulákra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az x négyzet mínusz 10x plusz 1 egyenlő nulla egyenlet gyökei x1 és x2. Mennyi x1 négyzet plusz x2 négyzet? A gyökök csúnya gyökös számok, tíz másodperced van!',
      show: [{ t: 'iras', text: 'x² − 10x + 1 = 0', at: 0.2 }, { t: 'iras', text: 'x₁² + x₂² = ?', at: 0.55 }, { t: 'emoji', e: '⏱️', at: 0.85 }] },
    { say: 'Gyökök kiszámolása nélkül is megy. A videóban megmutatom, hogyan.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: a megoldóképlet levezetése, a Viète-formulák bizonyítása, szimmetrikus kifejezések, új ismeretlen, és paraméteres egyenletek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A megoldóképlet levezetése', szo: 'levezetése' }, { html: 'Viète-formulák bizonyítása', szo: 'bizonyítása' },
        { html: 'Szimmetrikus kifejezések', szo: 'szimmetrikus' }, { html: 'Új ismeretlen', szo: 'új ismeretlen' },
        { html: 'Paraméteres egyenletek', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.3', title: 'Másodfokú egyenlet emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a másodfokú egyenlet nem cél, hanem eszköz. Szinte minden második részes feladatban előjön, és a szóbelin tétel is.',
        show: kiemelt('purple', 'Eszköz és szóbeli tétel', 'A megoldóképlet levezetése és a Viète-formulák bizonyítása <b>szóbeli tétel</b>.') },
      { say: 'Az írásbelin visszatérő típus a másodfokúra visszavezethető egyenlet: negyedfokú, törtes, ismétlődő kifejezés.', show: sor('blue', '1', `visszavezethető egyenletek: ${K('x', 4)} − 5${N('x')} + 4 = 0, új ismeretlen`) },
      { say: 'A Viète-formulákkal a gyökök kiszámolása nélkül kapsz meg kifejezéseket, például a négyzetösszeget.', show: sor('green', '2', `szimmetrikus kifejezések: ${N(X1)} + ${N(X2)},   ${tort('1', X1)} + ${tort('1', X2)}`) },
      { say: 'És a paraméteres egyenletek: mikor van egy, két, vagy nincs megoldás, és milyen előjelűek a gyökök.', show: sor('amber', '3', 'paraméteres egyenletek: a gyökök száma és előjele') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'A megoldóképlet levezetése – 1.', steps: [
      { say: 'Induljunk az a x négyzet plusz b x plusz c egyenlő nulla egyenletből, ahol a nem nulla.', show: lev(`a${N('x')} + bx + c`, '0', ': a      (a ≠ 0)') },
      { say: 'Első lépés: osszuk el mindkét oldalt a-val. Ezt szabad, mert a nem nulla. A szóbelin ezt mondd is ki! Az új egyenlet: x négyzet plusz b per a-szor x plusz c per a egyenlő nulla.', show: lev(`${N('x')} + ${tort('b', 'a')}x + ${tort('c', 'a')}`, '0', 'teljes négyzet') },
      { say: 'Második lépés: teljes négyzet. Az x plusz b per 2a a négyzeten kibontva éppen x négyzet plusz b per a x, plusz egy maradék: b négyzet per 4a négyzet. Ezt a maradékot le kell vonni.', show: lev(`${N(`(x + ${B2A})`)} − ${tort(N('b'), '4' + N('a'))} + ${tort('c', 'a')}`, '0', 'rendezés') },
      { say: 'Harmadik lépés: átrendezek. A négyzet marad a bal oldalon, a jobb oldalra b négyzet per 4a négyzet mínusz c per a kerül.', show: lev(N(`(x + ${B2A})`), `${tort(N('b'), '4' + N('a'))} − ${tort('c', 'a')}`, 'közös nevező') },
      { say: 'Közös nevezőre hozok: a c per a-t 4a-val bővítem. A számláló b négyzet mínusz 4ac, a diszkrimináns!', show: lev(N(`(x + ${B2A})`), tort(`${N('b')} − 4ac`, '4' + N('a'))) },
      { say: 'Az ismeretlen most már egyetlen helyen van: egy négyzet belsejében. Ez a teljes négyzetté alakítás lényege.', show: jegyzet('Az x egyetlen helyre került: egy négyzet belsejébe!') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A megoldóképlet levezetése – 2.', steps: [
      { say: 'Negyedik lépés: diszkusszió. A nevező, 4a négyzet, mindig pozitív. Ha D negatív, a jobb oldal negatív, a bal oldal egy négyzet, ami nem lehet negatív. Nincs valós megoldás.', show: sor('red', '•', `D &lt; 0:   bal oldal ≥ 0,   jobb oldal &lt; 0   ⟶   nincs valós megoldás`) },
      { say: 'Ha D legalább nulla, mindkét oldalból gyököt vonhatunk. A nevező gyöke 2-szer a abszolútértéke.', show: [lev(N(`(x + ${B2A})`), tort('D', '4' + N('a')), '√   (D ≥ 0, két előjel: ±)'), lev(`x + ${B2A}`, `± ${tort('√D', '2|a|')}`)] },
      { say: 'De a plusz-mínusz miatt az abszolútérték elhagyható: ha a negatív, csak a két ág cserél helyet. Ezért írhatunk 2a-t.', show: [lev(`x + ${B2A}`, `± ${tort('√D', '2a')}`, `− ${B2A}`), telj(jegyzet('A ± miatt 2|a| helyett 2a írható: negatív a-nál csak a két ág cserél helyet.'))] },
      { say: 'Mindkét oldalból kivonjuk a b per 2a-t, és kész a megoldóképlet!', show: eredmeny(`x<sub>1,2</sub> = ${tort('−b ± √(b<sup>2</sup> − 4ac)', '2a')}`) },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'Ugyanez egy konkrét példán', steps: [
      { say: 'Nézzük ugyanezt egy konkrét példán: 2x négyzet plusz 8x mínusz 10 egyenlő nulla. Osztok 2-vel: x négyzet plusz 4x mínusz 5 egyenlő nulla.', show: [lev(`2${N('x')} + 8x − 10`, '0', ': 2'), lev(`${N('x')} + 4x − 5`, '0', 'teljes négyzet')] },
      { say: 'Teljes négyzet: x plusz 2 a négyzeten, mínusz 4, mínusz 5. Hozzáadok 9-et: x plusz 2 a négyzeten egyenlő 9.', show: [lev(`${N('(x + 2)')} − 4 − 5`, '0', '+ 9'), lev(N('(x + 2)'), '9', GY2)] },
      { say: 'Az első ág: x plusz 2 egyenlő 3. Kivonok 2-t: x egyenlő 1.', show: [lev('x + 2', '3', '− 2', { uj: true }), lev(X1, '1')] },
      { say: 'A második ág: x plusz 2 egyenlő mínusz 3. Kivonok 2-t: x egyenlő mínusz 5.', show: [lev('x + 2', '−3', '− 2', { uj: true }), lev(X2, '−5')] },
      { say: 'Ellenőrzés: 2 plusz 8 mínusz 10, az 0. És 50 mínusz 40 mínusz 10, az is 0.', show: ELL('x = 1 → 2 + 8 − 10 = 0 ✓      x = −5 → 50 − 40 − 10 = 0 ✓') },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: 'A Viète-formulák bizonyítása', steps: [
      { say: 'A Viète-formulák bizonyítása, első módszer: adjuk össze a két gyököt a megoldóképletből. A gyökös tagok kiesnek, mínusz 2b per 2a marad, és ez mínusz b per a.',
      show: [lev(`${X1} + ${X2}`, `${tort('−b + √D', '2a')} + ${tort('−b − √D', '2a')}`, 'a √D kiesik'), lev('', `${tort('−2b', '2a')} = −${tort('b', 'a')}`)] },
      { say: 'A szorzat: a számlálóban két tag összegének és különbségének szorzata, vagyis b négyzet mínusz D.', show: [lev(`${X1} · ${X2}`, `${tort('−b + √D', '2a')} · ${tort('−b − √D', '2a')}`, '(u + v)(u − v)', { uj: true }), lev('', tort(`${N('b')} − D`, '4' + N('a')), `D = ${N('b')} − 4ac`)] },
      { say: 'A D helyére b négyzet mínusz 4ac jön, és 4ac marad. Egyszerűsítek 4a-val: c per a.', show: [lev('', tort(`${N('b')} − (${N('b')} − 4ac)`, '4' + N('a')), 'összevonás'), lev('', `${tort('4ac', '4' + N('a'))} = ${tort('c', 'a')}`)] },
    ] },
    // 7
    { kicker: 'Bizonyítás', title: 'Viète-formulák: a második módszer', steps: [
      { say: 'Második módszer: a gyöktényezős alakból. Bontsd ki az a-szor x mínusz x1, szorozva x mínusz x2 szorzatot, és hasonlítsd össze az együtthatókat!', show: lev(`a(x − ${X1})(x − ${X2})`, `a${N('x')} − a(${X1} + ${X2})x + a${X1}${X2}`) },
      { say: 'Az x együtthatója: b egyenlő mínusz a-szor az összeg. Osztok mínusz a-val: az összeg mínusz b per a.', show: [lev('b', `−a(${X1} + ${X2})`, ': (−a)', { uj: true }), lev(`−${tort('b', 'a')}`, `${X1} + ${X2}`)] },
      { say: 'A konstans: c egyenlő a-szor a szorzat. Osztok a-val: a szorzat c per a. Ugyanazt kaptuk.', show: [lev('c', `a · ${X1}${X2}`, ': a', { uj: true }), lev(tort('c', 'a'), `${X1}${X2}`)] },
      { say: 'A szóbelin rákérdezhetnek a megfordításra is: ha két szám összege mínusz b per a, a szorzata c per a, akkor ők az egyenlet gyökei. Ezért lehet összegből és szorzatból egyenletet felírni.',
        show: jegyzet('Megfordítás: ha u + v = −b/a és uv = c/a, akkor u és v az egyenlet gyökei.') },
    ] },
    // 8
    { kicker: 'Viète-formulák', title: 'Szimmetrikus kifejezések', steps: [
      { say: 'A Viète-formulák igazi ereje: a gyökök kiszámolása nélkül kapsz meg kifejezéseket. Jelöljük az összeget S-sel, a szorzatot P-vel.', show: sor('blue', '•', `S = ${X1} + ${X2} = −${tort('b', 'a')},      P = ${X1}${X2} = ${tort('c', 'a')}`) },
      { say: 'A négyzetösszeg: az összeg négyzetéből elveszem a kétszeres szorzatot. S négyzet mínusz 2P.', show: [lev(`${N(X1)} + ${N(X2)}`, `${N(`(${X1} + ${X2})`)} − 2${X1}${X2}`), lev('', `${N('S')} − 2P`)] },
      { say: 'A reciprokok összege: közös nevezőre hozva S per P.', show: [lev(`${tort('1', X1)} + ${tort('1', X2)}`, tort(`${X1} + ${X2}`, `${X1}${X2}`), null, { uj: true, tone: 'purple' }), lev('', tort('S', 'P'), null, { tone: 'purple' })] },
      { say: 'A különbség négyzete: S négyzet mínusz 4P. És a köbök összege: S köb mínusz 3PS.', show: [lev(N(`(${X1} − ${X2})`), `${N('S')} − 4P`, null, { uj: true, tone: 'amber' }), lev(`${K(X1, 3)} + ${K(X2, 3)}`, `${K('S', 3)} − 3PS`, null, { tone: 'amber' })] },
      { say: 'Ezek mind az 5.2-es nevezetes azonosságokból jönnek. Nem kell bemagolni, egy perc alatt levezethető.', show: jegyzet('Nem kell magolni: a nevezetes azonosságokból bármikor levezethető.') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Az x négyzet mínusz 10x plusz 1 egyenlő nulla gyökeinek négyzetösszege.', show: sor('blue', '❓', `${N('x')} − 10x + 1 = 0:      ${N(X1)} + ${N(X2)} = ?`) },
      { say: 'Először: vannak egyáltalán valós gyökök? D egyenlő 100 mínusz 4, az 96, pozitív. Ezt soha ne hagyd ki!', show: lev('D', '100 − 4 = 96', 'pozitív: két valós gyök van') },
      { say: 'Az összeg 10, a szorzat 1. A négyzetösszeg S négyzet mínusz 2P: 10 a négyzeten mínusz 2-szer 1, az 98.', show: [lev(`${N(X1)} + ${N(X2)}`, `${N('S')} − 2P`, 'S = 10,   P = 1', { uj: true }), lev('', `${N('10')} − 2 · 1 = 98`)] },
      { say: 'Bónusz: a reciprokok összege S per P, az 10.', show: lev(`${tort('1', X1)} + ${tort('1', X2)}`, `${tort('S', 'P')} = ${tort('10', '1')} = 10`, null, { uj: true, tone: 'green' }) },
      { say: 'Ellenőrzés: a gyökök 5 plusz-mínusz gyök 24. A négyzetük összege 2-szer 25 plusz 24, vagyis 98. Stimmel!', show: ELL(`x<sub>1,2</sub> = 5 ± √24:   ${N('(5 + √24)')} + ${N('(5 − √24)')} = 2 · (25 + 24) = 98 ✓`) },
      { say: 'A válasz 98, gyökvonás nélkül.', show: valasz(`${N(X1)} + ${N(X2)} = <b>98</b>`) },
    ] },
    // 10
    { kicker: 'Új ismeretlen', title: 'Negyedfokú egyenlet', steps: [
      { say: 'Az x a negyediken mínusz 5x négyzet plusz 4 egyenlő nulla negyedfokú. De az x a negyediken az x négyzet négyzete! Legyen u egyenlő x négyzet. Így u négyzet mínusz 5u plusz 4 egyenlő nulla.',
      show: [lev(`${K('x', 4)} − 5${N('x')} + 4`, '0', `u = ${N('x')},   u ≥ 0`), lev(`${N('u')} − 5u + 4`, '0', 'összeg: 5,   szorzat: 4')] },
      { say: 'A kikötés fontos: u egy négyzet, tehát nem negatív. Az új egyenlet gyökei: 1 és 4. Mindkettő megfelel.', show: [lev('u<sub>1</sub>', '1'), lev('u<sub>2</sub>', '4')] },
      { say: 'Most vissza az x-hez! x négyzet egyenlő 1: gyököt vonok, x egyenlő plusz-mínusz 1.', show: [lev(N('x'), '1', GY2, { uj: true, tone: 'purple' }), lev(X12, '±1', null, { tone: 'purple' })] },
      { say: 'x négyzet egyenlő 4: x egyenlő plusz-mínusz 2. Minden pozitív u két x-et ad!', show: [lev(N('x'), '4', GY2, { uj: true, tone: 'purple' }), lev('x<sub>3,4</sub>', '±2', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés x egyenlő 2-vel: 16 mínusz 20 plusz 4, az 0. x egyenlő 1-gyel: 1 mínusz 5 plusz 4, az 0. A negatívaknál ugyanez, mert páros kitevők vannak.', show: ELL('x = ±2 → 16 − 20 + 4 = 0 ✓      x = ±1 → 1 − 5 + 4 = 0 ✓') },
      { say: 'Négy megoldás van.', show: valasz('x ∈ { <b>−2;  −1;  1;  2</b> }') },
      { say: 'Vigyázz: az x a negyediken mínusz 3x négyzet mínusz 4 egyenletnél az u gyökei 4 és mínusz 1. A mínusz 1 nem lehet x négyzet, így csak két megoldás van: plusz-mínusz 2.',
        show: sor('red', '✗', `${K('x', 4)} − 3${N('x')} − 4 = 0:   u = 4 ⟶ x = ±2;   u = −1 &lt; 0 ⟶ nincs x`) },
    ] },
    // 11
    { kicker: 'Új ismeretlen', title: 'Ismétlődő kifejezés', steps: [
      { say: 'Oldjuk meg: nulla egyenlő x négyzet mínusz 2x, a négyzeten, mínusz 2-szer x négyzet mínusz 2x, mínusz 3. A kibontás negyedfokút adna. De a zárójel kétszer is szerepel! Ezt nevezzük el u-nak.', show: lev('0', `${N(`(${N('x')} − 2x)`)} − 2(${N('x')} − 2x) − 3`, `u = ${N('x')} − 2x`) },
      { say: 'Az u-val: nulla egyenlő u négyzet mínusz 2u mínusz 3. Két szám kell, amelyek összege 2, szorzata mínusz 3.', show: lev('0', `${N('u')} − 2u − 3`, 'összeg: 2,   szorzat: −3') },
      { say: 'A gyökök 3 és mínusz 1. De ez még csak az u! Mindkét értékből vissza kell térnünk az x-hez.', show: [lev('u<sub>1</sub>', '3'), lev('u<sub>2</sub>', '−1'), jegyzet('u még nem a megoldás: vissza az x-hez!')] },
    ] },
    // 12
    { kicker: 'Új ismeretlen', title: 'Ismétlődő kifejezés – vissza az x-hez', steps: [
      { say: 'Két másodfokú egyenlet jön. Az első: x négyzet mínusz 2x egyenlő 3. Kivonok 3-at, az összeg 2, a szorzat mínusz 3. A gyökök 3 és mínusz 1.', show: [lev(`${N('x')} − 2x`, '3', '− 3'), lev(`${N('x')} − 2x − 3`, '0', 'összeg: 2,   szorzat: −3'), lev(X1, '3'), lev(X2, '−1')] },
      { say: 'A második: x négyzet mínusz 2x egyenlő mínusz 1. Hozzáadok 1-et: x négyzet mínusz 2x plusz 1 egyenlő nulla. Ez teljes négyzet: x mínusz 1 a négyzeten egyenlő nulla. Egyetlen gyök van: x egyenlő 1.',
      show: [lev(`${N('x')} − 2x`, '−1', '+ 1', { uj: true, tone: 'purple' }), lev(`${N('x')} − 2x + 1`, '0', 'teljes négyzet', { tone: 'purple' }), lev(N('(x − 1)'), '0', null, { tone: 'purple' }), lev('x<sub>3</sub>', '1', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: x egyenlő 1-nél a zárójel mínusz 1. 1 plusz 2 mínusz 3, az 0. x egyenlő 3-nál és mínusz 1-nél a zárójel 3: 9 mínusz 6 mínusz 3, az is 0.', show: ELL('x = 1 → 1 + 2 − 3 = 0 ✓      x = 3 vagy −1 → 9 − 6 − 3 = 0 ✓') },
      { say: 'A megoldások: mínusz 1, 1 és 3.', show: valasz('x ∈ { <b>−1;  1;  3</b> }') },
    ] },
    // 13
    { kicker: 'Új ismeretlen', title: 'Reciprok kifejezések', steps: [
      { say: 'Egy nehezebb típus: nulla egyenlő x plusz 1 per x, a négyzeten, mínusz 5-ször x plusz 1 per x, plusz 6. Kikötés: x nem nulla. Legyen u egyenlő x plusz 1 per x.', show: lev('0', `${N(`(x + ${tort('1', 'x')})`)} − 5(x + ${tort('1', 'x')}) + 6`, `u = x + ${tort('1', 'x')},   x ≠ 0`) },
      { say: 'Az u-val: nulla egyenlő u négyzet mínusz 5u plusz 6. Az összeg 5, a szorzat 6: u egyenlő 2 vagy 3.', show: [lev('0', `${N('u')} − 5u + 6`, 'összeg: 5,   szorzat: 6'), lev('u<sub>1</sub>', '2'), lev('u<sub>2</sub>', '3')] },
      { say: 'Hasznos tudni: ha u egyenlő x plusz 1 per x, akkor x négyzet plusz 1 per x négyzet egyenlő u négyzet mínusz 2. Így a négyzetes változat is erre a típusra vezethető vissza.',
      show: jegyzet(`u = x + 1/x  ⟶  ${N('x')} + 1/${N('x')} = ${N('u')} − 2`) },
    ] },
    // 14
    { kicker: 'Új ismeretlen', title: 'Reciprok kifejezések – vissza az x-hez', steps: [
      { say: 'Az első: x plusz 1 per x egyenlő 2. Szorzok x-szel: x négyzet plusz 1 egyenlő 2x. Kivonok 2x-et: x négyzet mínusz 2x plusz 1 egyenlő nulla. Ez x mínusz 1 a négyzeten, tehát x egyenlő 1.',
      show: [lev(`x + ${tort('1', 'x')}`, '2', '· x'), lev(`${N('x')} + 1`, '2x', '− 2x,  teljes négyzet'), lev(N('(x − 1)'), '0'), lev(X1, '1')] },
      { say: 'A második: x plusz 1 per x egyenlő 3. Szorzok x-szel: x négyzet plusz 1 egyenlő 3x. Kivonok 3x-et: x négyzet mínusz 3x plusz 1 egyenlő nulla. A megoldóképletből a gyökök 3 plusz-mínusz gyök 5, per 2.',
      show: [lev(`x + ${tort('1', 'x')}`, '3', '· x', { uj: true, tone: 'purple' }), lev(`${N('x')} + 1`, '3x', '− 3x', { tone: 'purple' }), lev(`${N('x')} − 3x + 1`, '0', 'megoldóképlet', { tone: 'purple' }), lev('x<sub>2,3</sub>', tort('3 ± √5', '2'), null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: x egyenlő 1-nél u egyenlő 2, és 4 mínusz 10 plusz 6, az 0. A másik kettőnél a Viète-formula szerint a szorzatuk 1, tehát x plusz 1 per x éppen a két gyök összege, 3. És 9 mínusz 15 plusz 6, az 0.',
      show: ELL('x = 1 → u = 2: 4 − 10 + 6 = 0 ✓      x<sub>2</sub>x<sub>3</sub> = 1 ⟶ u = x<sub>2</sub> + x<sub>3</sub> = 3: 9 − 15 + 6 = 0 ✓') },
      { say: 'Három megoldás van: 1, és 3 plusz-mínusz gyök 5, per 2.', show: valasz(`${X1} = <b>1</b>,      x<sub>2,3</sub> = <b>(3 ± √5) : 2</b>`) },
    ] },
    // 15
    { kicker: 'Paraméter', title: 'Pontosan egy megoldás – és az a = 0 eset', steps: [
      { say: 'Mely p értékekre van a p mínusz 1-szer x négyzet, plusz 2px, plusz p plusz 2 egyenlő nulla egyenletnek pontosan egy valós megoldása?',
        show: sor('blue', '❓', `(p − 1)${N('x')} + 2px + p + 2 = 0:      pontosan egy valós megoldás?`) },
      { say: 'Az első lépés emelt szinten kötelező: lehet-e a főegyüttható nulla? Ha p egyenlő 1, az egyenlet elsőfokú: 2x plusz 3 egyenlő nulla. Kivonok 3-at, osztok 2-vel: x egyenlő mínusz másfél. Pontosan egy megoldás van, tehát p egyenlő 1 jó!',
      show: [lev('2x + 3', '0', '− 3      (p = 1)', { tone: 'purple' }), lev('2x', '−3', ': 2', { tone: 'purple' }), lev('x', '−1,5', 'egy megoldás: p = 1 jó', { tone: 'purple' })] },
      { say: 'Ha p nem 1, az egyenlet másodfokú, és egy megoldás akkor van, ha D egyenlő nulla. D egyenlő 2p a négyzeten, mínusz 4-szer p mínusz 1-szer p plusz 2. Kibontva a 4p négyzet kiesik, és mínusz 4p plusz 8 marad.',
      show: [lev('D', `${N('(2p)')} − 4(p − 1)(p + 2)`, 'p ≠ 1,  zárójelbontás', { uj: true }), lev('', `4${N('p')} − 4${N('p')} − 4p + 8`, 'összevonás'), lev('', '−4p + 8')] },
    ] },
    // 16
    { kicker: 'Paraméter', title: 'Pontosan egy megoldás – a másodfokú eset', steps: [
      { say: 'A diszkrimináns legyen nulla: mínusz 4p plusz 8 egyenlő nulla. Hozzáadok 4p-t: 8 egyenlő 4p. Osztok 4-gyel: p egyenlő 2.', show: [lev('−4p + 8', '0', '+ 4p      (p ≠ 1)'), lev('8', '4p', ': 4'), lev('2', 'p')] },
      { say: 'Nézzük meg, mi lesz ekkor az egyenlet: x négyzet plusz 4x plusz 4 egyenlő nulla. Ez az x plusz 2 a négyzeten, egyetlen gyöke van, a mínusz 2.', show: [lev(`${N('x')} + 4x + 4`, '0', 'p = 2,  teljes négyzet', { uj: true, tone: 'purple' }), lev(N('(x + 2)'), '0', null, { tone: 'purple' }), lev('x', '−2', 'egy megoldás: p = 2 jó', { tone: 'purple' })] },
      { say: 'Tehát két jó érték van: p egyenlő 1 és p egyenlő 2.', show: valasz('p = <b>1</b>   vagy   p = <b>2</b>') },
      { say: 'A szöveg számít! Ha a feladat azt írja, hogy az egyenletnek, akkor az a egyenlő nulla esetet is vizsgálni kell. Ha azt, hogy a másodfokú egyenletnek, akkor nem.', show: jegyzet('„az egyenletnek” ⟶ az a(p) = 0 esetet is meg kell vizsgálni!') },
    ] },
    // 17
    { kicker: 'Paraméter', title: 'A gyökök előjele', steps: [
      { say: 'Gyökök kiszámolása nélkül az előjelüket is megtudhatod. Két különböző pozitív gyökhöz három feltétel kell: D pozitív, a szorzat pozitív, az összeg pozitív.',
        show: kiemelt('purple', 'Két különböző pozitív gyök', `D &gt; 0,      ${X1}${X2} = ${tort('c', 'a')} &gt; 0,      ${X1} + ${X2} = −${tort('b', 'a')} &gt; 0`) },
      { say: 'Két különböző negatív gyöknél ugyanez, csak az összeg legyen negatív.', show: sor('blue', '−', `két negatív gyök:   D &gt; 0,   ${X1}${X2} &gt; 0,   ${X1} + ${X2} &lt; 0`) },
      { say: 'Ellentétes előjelű gyököknél elég egyetlen feltétel: a szorzat negatív.', show: sor('amber', '±', `ellentétes előjelű gyökök:   ${X1}${X2} = ${tort('c', 'a')} &lt; 0   (ekkor D &gt; 0 automatikusan)`) },
      { say: 'Ilyenkor ugyanis a és c ellentétes előjelű, a mínusz 4ac pozitív, így a D is. Azonos előjelnél viszont a D feltétel kell! Az x négyzet mínusz 2x plusz 5-nél az összeg és a szorzat is pozitív, mégsincs gyök, mert D negatív.',
        show: jegyzet(`${N('x')} − 2x + 5: S = 2 &gt; 0, P = 5 &gt; 0, de D = −16: nincs gyök! A D-t nem szabad kihagyni.`) },
    ] },
    // 18
    { kicker: 'Paraméter', title: 'Két különböző pozitív gyök: példa', steps: [
      { say: 'Példa: mely m-re van az x négyzet mínusz 2-szer m mínusz 1 x, plusz m négyzet mínusz 3 egyenlő nulla egyenletnek két különböző pozitív gyöke?', show: sor('blue', '❓', `${N('x')} − 2(m − 1)x + ${N('m')} − 3 = 0:      két különböző pozitív gyök?`) },
      { say: 'Az első feltétel a diszkrimináns. 2-szer m mínusz 1, a négyzeten, mínusz 4-szer m négyzet mínusz 3. Kibontva 4m négyzet mínusz 8m plusz 4, mínusz 4m négyzet plusz 12, összevonva 16 mínusz 8m.',
      show: [lev('D', `4${N('(m − 1)')} − 4(${N('m')} − 3)`, 'zárójelbontás'), lev('', `4${N('m')} − 8m + 4 − 4${N('m')} + 12`, 'összevonás'), lev('', '16 − 8m')] },
      { say: 'Ennek pozitívnak kell lennie: 16 mínusz 8m nagyobb, mint nulla. Kivonok 16-ot, és osztok mínusz 8-cal. Negatív számmal osztok, ezért a jel megfordul: m kisebb, mint 2.',
      show: [lev('16 − 8m', '0', '− 16', { jel: '&gt;', uj: true }), lev('−8m', '−16', ': (−8),  a jel megfordul', { jel: '&gt;' }), lev('m', '2', null, { jel: '&lt;' })] },
    ] },
    // 19
    { kicker: 'Paraméter', title: 'Két pozitív gyök: szorzat és összeg', steps: [
      { say: 'A második feltétel: a gyökök szorzata, m négyzet mínusz 3, pozitív. Hozzáadok 3-at: m négyzet nagyobb, mint 3.', show: [lev(`${N('m')} − 3`, '0', '+ 3', { jel: '&gt;', tone: 'purple' }), lev(N('m'), '3', null, { jel: '&gt;', tone: 'purple' })] },
      { say: 'Ez akkor igaz, ha m abszolútértéke nagyobb gyök 3-nál: m kisebb mínusz gyök 3-nál, vagy nagyobb gyök 3-nál.', show: sor('purple', '•', 'm &lt; −√3   <b>vagy</b>   m &gt; √3') },
      { say: 'A harmadik feltétel: a gyökök összege, 2-szer m mínusz 1, pozitív. Osztok 2-vel: m mínusz 1 nagyobb, mint nulla. Hozzáadok 1-et: m nagyobb 1-nél.', show: [lev('2(m − 1)', '0', ': 2', { jel: '&gt;', tone: 'amber' }), lev('m − 1', '0', '+ 1', { jel: '&gt;', tone: 'amber' }), lev('m', '1', null, { jel: '&gt;', tone: 'amber' })] },
    ] },
    // 20
    { kicker: 'Paraméter', title: 'Két pozitív gyök: a metszet', steps: [
      { say: 'Rajzoljuk fel a három feltételt egymás alá! A diszkriminánsból: m kisebb, mint 2.', show: [{ ...A.abra('s', SZAMEGYENES, 'számegyenes három feltétellel és a metszetükkel'), teljes: true }, cs('s', { mutat: ['r1'] })] },
      { say: 'A szorzatból: m kisebb mínusz gyök 3-nál, vagy nagyobb gyök 3-nál. Az összegből: m nagyobb 1-nél.', show: [cs('s', { mutat: ['r2'] }), cs('s', { mutat: ['r3'] })] },
      { say: 'A három feltétel metszete: m gyök 3 és 2 között. Próba m egyenlő 1,8-cal: a gyökök körülbelül 1,43 és 0,17, mindkettő pozitív.', show: [cs('s', { mutat: ['r4'] }), valasz('√3 &lt; m &lt; 2'), ELL('m = 1,8 → x ≈ 1,43 és 0,17, mindkettő pozitív ✓')] },
    ] },
    // 21
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a levezetésben nem mondod ki, hogy a nem nulla, és ezért oszthatsz vele.', show: sor('red', '1', 'levezetés: „a ≠ 0, ezért oszthatunk” – mondd ki!') },
      { say: 'A második: negyedfokúnál nem zárod ki a negatív u-t, vagy egy pozitív u-ból csak egy x-et írsz fel.', show: sor('red', '2', `u = ${N('x')} ≥ 0;   u = 4  ⟶  x = <b>±</b>2`) },
      { say: 'A harmadik: az új ismeretlen gyökeinél megállsz. A kérdés az x!', show: sor('red', '3', 'u értékei még nem a megoldások: vissza kell helyettesíteni!') },
      { say: 'A negyedik: paraméteres egyenletnél kimarad az a egyenlő nulla eset.', show: sor('red', '4', 'a(p) = 0: elsőfokú egyenlet – külön vizsgálni!') },
      { say: 'Az ötödik: Viète használata előtt nem nézed meg, hogy van-e egyáltalán valós gyök.', show: sor('red', '5', 'Viète csak D ≥ 0 esetén – előbb a diszkrimináns!') },
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A megoldóképlet teljes négyzetté alakítással jön: osztás a-val, teljes négyzet, diszkusszió, gyökvonás plusz-mínusszal.', show: sor('blue', '1', 'levezetés: : a  ⟶  teljes négyzet  ⟶  D előjele  ⟶  ±√') },
      { say: 'A Viète-formulák a megoldóképletből vagy a gyöktényezős alakból igazolhatók. Velük szimmetrikus kifejezéseket számolsz.', show: sor('purple', '2', `${N(X1)} + ${N(X2)} = ${N('S')} − 2P,      ${tort('1', X1)} + ${tort('1', X2)} = ${tort('S', 'P')}`) },
      { say: 'Ismétlődő kifejezésnél új ismeretlen, a kikötéssel együtt, és a végén vissza az x-hez.', show: sor('green', '3', `u = ${N('x')} ≥ 0,   u = x + 1/x,   u = ${N('x')} − 2x …   ⟶   vissza az x-hez`) },
      { say: 'Paraméteres egyenletnél először az a egyenlő nulla eset, utána a diszkrimináns, és ha kell, a gyökök előjele.', show: sor('amber', '4', 'a(p) = 0  ⟶  D(p)  ⟶  S és P előjele') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
