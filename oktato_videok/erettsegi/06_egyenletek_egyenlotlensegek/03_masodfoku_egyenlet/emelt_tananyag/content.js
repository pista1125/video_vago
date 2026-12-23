// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3 Másodfokú egyenlet, Viète-formulák · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/03-masodfoku-egyenlet (theory.tsx, emelt részek; examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Fő cél: a megoldóképlet levezetése teljes négyzettel és a Viète-formulák bizonyítása (szóbeli tétel), visszavezethető egyenletek,
// szimmetrikus kifejezések, paraméteres egyenletek (a(p) = 0 eset, gyökök előjele). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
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
      { say: 'Induljunk az a x négyzet plusz b x plusz c egyenlő nulla egyenletből, ahol a nem nulla.', show: sor('blue', '0', `a${N('x')} + bx + c = 0,      a ≠ 0`) },
      { say: 'Első lépés: osszunk a-val. Ezt szabad, mert a nem nulla. A szóbelin ezt mondd is ki!', show: sor('blue', '1', `${N('x')} + ${tort('b', 'a')}x + ${tort('c', 'a')} = 0      (a ≠ 0, ezért oszthatunk)`) },
      { say: 'Második lépés: teljes négyzet. Az x plusz b per 2a a négyzeten kibontva éppen x négyzet plusz b per a x, plusz egy maradék: b négyzet per 4a négyzet. Ezt a maradékot le kell vonni.',
        show: sor('purple', '2', `${N(`(x + ${tort('b', '2a')})`)} − ${tort(N('b'), '4' + N('a'))} + ${tort('c', 'a')} = 0`) },
      { say: 'Harmadik lépés: átrendezek, és közös nevezőre hozok. A jobb oldalon a számláló b négyzet mínusz 4ac, a diszkrimináns!',
        show: sor('purple', '3', `${N(`(x + ${tort('b', '2a')})`)} = ${tort(`${N('b')} − 4ac`, '4' + N('a'))}`) },
      { say: 'Az ismeretlen most már egyetlen helyen van: egy négyzet belsejében. Ez a teljes négyzetté alakítás lényege.', show: jegyzet('Az x egyetlen helyre került: egy négyzet belsejébe!') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A megoldóképlet levezetése – 2.', steps: [
      { say: 'Negyedik lépés: diszkusszió. A nevező, 4a négyzet, mindig pozitív. Ha D negatív, a jobb oldal negatív, a bal oldal egy négyzet, ami nem lehet negatív. Nincs valós megoldás.',
        show: sor('red', '4', `D &lt; 0:   bal oldal ≥ 0,   jobb oldal &lt; 0   ⟶   nincs valós megoldás`) },
      { say: 'Ha D legalább nulla, mindkét oldalból gyököt vonhatunk. A nevező gyöke 2-szer a abszolútértéke.', show: sor('blue', '5', `D ≥ 0:   x + ${tort('b', '2a')} = ± ${tort('√D', '2|a|')}`) },
      { say: 'De a plusz-mínusz miatt az abszolútérték elhagyható: ha a negatív, csak a két ág cserél helyet. Ezért írhatunk 2a-t.', show: jegyzet('A ± miatt 2|a| helyett 2a írható: negatív a-nál csak a két ág cserél helyet.') },
      { say: 'Kivonjuk a b per 2a-t, és kész a megoldóképlet!', show: eredmeny(`x<sub>1,2</sub> = ${tort('−b ± √(b<sup>2</sup> − 4ac)', '2a')}`) },
      { say: 'Egy konkrét példán: 2x négyzet plusz 8x mínusz 10 egyenlő nulla. Osztok 2-vel: x négyzet plusz 4x mínusz 5. Teljes négyzet: x plusz 2 a négyzeten mínusz 4 mínusz 5. Tehát x plusz 2 a négyzeten egyenlő 9.',
        show: sor('green', '6', `2${N('x')} + 8x − 10 = 0  ⟶  ${N('x')} + 4x − 5 = 0  ⟶  ${N('(x + 2)')} = 9`) },
      { say: 'x plusz 2 egyenlő plusz-mínusz 3, a gyökök 1 és mínusz 5. Ellenőrzés: 2 plusz 8 mínusz 10, az 0. És 50 mínusz 40 mínusz 10, az is 0.',
        show: [sor('green', '7', `x + 2 = ±3   ⟶   ${X1} = 1,   ${X2} = −5`), ELL('x = 1 → 2 + 8 − 10 = 0 ✓      x = −5 → 50 − 40 − 10 = 0 ✓')] },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'A Viète-formulák bizonyítása', steps: [
      { say: 'A Viète-formulák bizonyítása, első módszer: adjuk össze a két gyököt a megoldóképletből. A gyökös tagok kiesnek.',
        show: sor('blue', '1', `${X1} + ${X2} = ${tort('−b + √D', '2a')} + ${tort('−b − √D', '2a')} = ${tort('−2b', '2a')} = −${tort('b', 'a')}`) },
      { say: 'A szorzat: a számlálóban két tag összegének és különbségének szorzata, vagyis b négyzet mínusz D. A D helyére b négyzet mínusz 4ac jön, és 4ac marad.',
        show: sor('blue', '2', `${X1} · ${X2} = ${tort(`${N('b')} − D`, '4' + N('a'))} = ${tort(`${N('b')} − (${N('b')} − 4ac)`, '4' + N('a'))} = ${tort('4ac', '4' + N('a'))} = ${tort('c', 'a')}`) },
      { say: 'Második módszer: a gyöktényezős alakból. Bontsd ki az a-szor x mínusz x1, szorozva x mínusz x2 szorzatot, és hasonlítsd össze az együtthatókat!',
        show: sor('purple', '3', `a(x − ${X1})(x − ${X2}) = a${N('x')} − a(${X1} + ${X2})x + a${X1}${X2}`) },
      { say: 'Az x együtthatója: b egyenlő mínusz a-szor az összeg. A konstans: c egyenlő a-szor a szorzat. Ugyanazt kaptuk.',
        show: sor('purple', '4', `b = −a(${X1} + ${X2})  ⟶  ${X1} + ${X2} = −${tort('b', 'a')};      c = a${X1}${X2}  ⟶  ${X1}${X2} = ${tort('c', 'a')}`) },
      { say: 'A szóbelin rákérdezhetnek a megfordításra is: ha két szám összege mínusz b per a, a szorzata c per a, akkor ők az egyenlet gyökei. Ezért lehet összegből és szorzatból egyenletet felírni.',
        show: jegyzet('Megfordítás: ha u + v = −b/a és uv = c/a, akkor u és v az egyenlet gyökei.') },
    ] },
    // 6
    { kicker: 'Viète-formulák', title: 'Szimmetrikus kifejezések', steps: [
      { say: 'A Viète-formulák igazi ereje: a gyökök kiszámolása nélkül kapsz meg kifejezéseket. Jelöljük az összeget S-sel, a szorzatot P-vel.', show: sor('blue', '0', `S = ${X1} + ${X2} = −${tort('b', 'a')},      P = ${X1}${X2} = ${tort('c', 'a')}`) },
      { say: 'A négyzetösszeg: az összeg négyzetéből elveszem a kétszeres szorzatot. S négyzet mínusz 2P.', show: sor('blue', '1', `${N(X1)} + ${N(X2)} = ${N(`(${X1} + ${X2})`)} − 2${X1}${X2} = ${N('S')} − 2P`) },
      { say: 'A reciprokok összege: közös nevezőre hozva S per P.', show: sor('purple', '2', `${tort('1', X1)} + ${tort('1', X2)} = ${tort(`${X1} + ${X2}`, `${X1}${X2}`)} = ${tort('S', 'P')}`) },
      { say: 'A különbség négyzete: S négyzet mínusz 4P. És a köbök összege: S köb mínusz 3PS.', show: sor('amber', '3', `${N(`(${X1} − ${X2})`)} = ${N('S')} − 4P,      ${K(X1, 3)} + ${K(X2, 3)} = ${K('S', 3)} − 3PS`) },
      { say: 'Ezek mind az 5.2-es nevezetes azonosságokból jönnek. Nem kell bemagolni, egy perc alatt levezethető.', show: jegyzet('Nem kell magolni: a nevezetes azonosságokból bármikor levezethető.') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Az x négyzet mínusz 10x plusz 1 egyenlő nulla gyökeinek négyzetösszege.', show: sor('blue', '❓', `${N('x')} − 10x + 1 = 0:      ${N(X1)} + ${N(X2)} = ?`) },
      { say: 'Először: vannak egyáltalán valós gyökök? D egyenlő 100 mínusz 4, az 96, pozitív. Ezt soha ne hagyd ki!', show: sor('blue', '1', 'D = 100 − 4 = 96 &gt; 0      ⟶      két valós gyök van') },
      { say: 'Az összeg 10, a szorzat 1. A négyzetösszeg 10 a négyzeten mínusz 2-szer 1, az 98.', show: sor('purple', '2', `S = 10,   P = 1      ⟶      ${N(X1)} + ${N(X2)} = 100 − 2 = 98`) },
      { say: 'Bónusz: a reciprokok összege S per P, az 10.', show: sor('green', '3', `${tort('1', X1)} + ${tort('1', X2)} = ${tort('10', '1')} = 10`) },
      { say: 'Ellenőrzés: a gyökök 5 plusz-mínusz gyök 24. A négyzetük összege 2-szer 25 plusz 24, vagyis 98. Stimmel!', show: ELL(`x<sub>1,2</sub> = 5 ± √24:   ${N('(5 + √24)')} + ${N('(5 − √24)')} = 2 · (25 + 24) = 98 ✓`) },
      { say: 'A válasz 98, gyökvonás nélkül.', show: valasz(`${N(X1)} + ${N(X2)} = <b>98</b>`) },
    ] },
    // 8
    { kicker: 'Új ismeretlen', title: 'Negyedfokú egyenlet', steps: [
      { say: 'Az x a negyediken mínusz 5x négyzet plusz 4 egyenlő nulla negyedfokú. De az x a negyediken az x négyzet négyzete! Legyen u egyenlő x négyzet.',
        show: sor('blue', '1', `${K('x', 4)} − 5${N('x')} + 4 = 0      u = ${N('x')} ≥ 0:      ${N('u')} − 5u + 4 = 0`) },
      { say: 'A kikötés fontos: u egy négyzet, tehát nem negatív. Az új egyenlet gyökei: 1 és 4.', show: sor('blue', '2', 'u = 1   vagy   u = 4      (mindkettő ≥ 0)') },
      { say: 'Most vissza az x-hez! x négyzet egyenlő 1: x egyenlő plusz-mínusz 1. x négyzet egyenlő 4: x egyenlő plusz-mínusz 2. Minden pozitív u két x-et ad!',
        show: sor('purple', '3', `${N('x')} = 1 ⟶ x = ±1;      ${N('x')} = 4 ⟶ x = ±2`) },
      { say: 'Ellenőrzés x egyenlő 2-vel: 16 mínusz 20 plusz 4, az 0. x egyenlő 1-gyel: 1 mínusz 5 plusz 4, az 0. A negatívaknál ugyanez, mert páros kitevők vannak.', show: ELL('x = ±2 → 16 − 20 + 4 = 0 ✓      x = ±1 → 1 − 5 + 4 = 0 ✓') },
      { say: 'Négy megoldás van.', show: valasz('x ∈ { <b>−2;  −1;  1;  2</b> }') },
      { say: 'Vigyázz: az x a negyediken mínusz 3x négyzet mínusz 4 egyenletnél az u gyökei 4 és mínusz 1. A mínusz 1 nem lehet x négyzet, így csak két megoldás van: plusz-mínusz 2.',
        show: sor('red', '✗', `${K('x', 4)} − 3${N('x')} − 4 = 0:   u = 4 ⟶ x = ±2;   u = −1 &lt; 0 ⟶ nincs x`) },
    ] },
    // 9
    { kicker: 'Új ismeretlen', title: 'Ismétlődő kifejezés', steps: [
      { say: 'Oldjuk meg: x négyzet mínusz 2x, a négyzeten, mínusz 2-szer x négyzet mínusz 2x, mínusz 3 egyenlő nulla. A kibontás negyedfokút adna. De a zárójel kétszer is szerepel!',
        show: sor('blue', '1', `${N(`(${N('x')} − 2x)`)} − 2(${N('x')} − 2x) − 3 = 0      u = ${N('x')} − 2x`) },
      { say: 'u négyzet mínusz 2u mínusz 3 egyenlő nulla. A gyökök 3 és mínusz 1.', show: sor('blue', '2', `${N('u')} − 2u − 3 = 0      ⟶      u = 3   vagy   u = −1`) },
      { say: 'Vissza az x-hez, két másodfokú egyenlet jön. Az első: x négyzet mínusz 2x egyenlő 3, a gyökei 3 és mínusz 1.', show: sor('purple', '3', `${N('x')} − 2x − 3 = 0      ⟶      x = 3   vagy   x = −1`) },
      { say: 'A második: x négyzet mínusz 2x egyenlő mínusz 1, vagyis x mínusz 1 a négyzeten egyenlő nulla. Ez egyetlen gyök: x egyenlő 1.', show: sor('purple', '4', `${N('x')} − 2x + 1 = 0  ⟶  ${N('(x − 1)')} = 0      ⟶      x = 1`) },
      { say: 'Ellenőrzés: x egyenlő 1-nél a zárójel mínusz 1. 1 plusz 2 mínusz 3, az 0. x egyenlő 3-nál és mínusz 1-nél a zárójel 3: 9 mínusz 6 mínusz 3, az is 0.', show: ELL('x = 1 → 1 + 2 − 3 = 0 ✓      x = 3 vagy −1 → 9 − 6 − 3 = 0 ✓') },
      { say: 'A megoldások: mínusz 1, 1 és 3.', show: valasz('x ∈ { <b>−1;  1;  3</b> }') },
    ] },
    // 10
    { kicker: 'Új ismeretlen', title: 'Reciprok kifejezések', steps: [
      { say: 'Egy nehezebb típus: x plusz 1 per x, a négyzeten, mínusz 5-ször x plusz 1 per x, plusz 6 egyenlő nulla. Kikötés: x nem nulla. Legyen u egyenlő x plusz 1 per x.',
        show: sor('blue', '1', `${N(`(x + ${tort('1', 'x')})`)} − 5(x + ${tort('1', 'x')}) + 6 = 0,   x ≠ 0;      u = x + ${tort('1', 'x')}`) },
      { say: 'u négyzet mínusz 5u plusz 6 egyenlő nulla: u egyenlő 2 vagy 3.', show: sor('blue', '2', `${N('u')} − 5u + 6 = 0      ⟶      u = 2   vagy   u = 3`) },
      { say: 'x plusz 1 per x egyenlő 2. Szorzok x-szel: x négyzet mínusz 2x plusz 1 egyenlő nulla, ez x mínusz 1 a négyzeten. Tehát x egyenlő 1.', show: sor('purple', '3', `x + ${tort('1', 'x')} = 2  ⟶  ${N('(x − 1)')} = 0  ⟶  x = 1`) },
      { say: 'x plusz 1 per x egyenlő 3: x négyzet mínusz 3x plusz 1 egyenlő nulla. A gyökök 3 plusz-mínusz gyök 5, per 2.', show: sor('purple', '4', `x + ${tort('1', 'x')} = 3  ⟶  ${N('x')} − 3x + 1 = 0  ⟶  x = ${tort('3 ± √5', '2')}`) },
      { say: 'Ellenőrzés: x egyenlő 1-nél u egyenlő 2, és 4 mínusz 10 plusz 6, az 0. A másik kettőnél a Viète-formula szerint a szorzatuk 1, tehát x plusz 1 per x éppen a két gyök összege, 3. És 9 mínusz 15 plusz 6, az 0.',
        show: ELL('x = 1 → u = 2: 4 − 10 + 6 = 0 ✓      x₁x₂ = 1 ⟶ u = x₁ + x₂ = 3: 9 − 15 + 6 = 0 ✓') },
      { say: 'Hasznos tudni: ha u egyenlő x plusz 1 per x, akkor x négyzet plusz 1 per x négyzet egyenlő u négyzet mínusz 2. Így a négyzetes változat is erre a típusra vezethető vissza.',
        show: jegyzet(`u = x + 1/x  ⟶  ${N('x')} + 1/${N('x')} = ${N('u')} − 2`) },
    ] },
    // 11
    { kicker: 'Paraméter', title: 'Pontosan egy megoldás – és az a = 0 eset', steps: [
      { say: 'Mely p értékekre van a p mínusz 1-szer x négyzet, plusz 2px, plusz p plusz 2 egyenlő nulla egyenletnek pontosan egy valós megoldása?',
        show: sor('blue', '❓', `(p − 1)${N('x')} + 2px + p + 2 = 0:      pontosan egy valós megoldás?`) },
      { say: 'Az első lépés emelt szinten kötelező: lehet-e a főegyüttható nulla? Ha p egyenlő 1, az egyenlet elsőfokú: 2x plusz 3 egyenlő nulla. Ennek pontosan egy megoldása van, x egyenlő mínusz másfél. Tehát p egyenlő 1 jó!',
        show: sor('purple', '1', 'p = 1:   2x + 3 = 0   ⟶   x = −1,5   (egy megoldás) ✓') },
      { say: 'Ha p nem 1, az egyenlet másodfokú, és egy megoldás akkor van, ha D egyenlő nulla. D egyenlő 4p négyzet mínusz 4-szer p mínusz 1-szer p plusz 2.', show: sor('blue', '2', `p ≠ 1:   D = 4${N('p')} − 4(p − 1)(p + 2) = 4${N('p')} − 4${N('p')} − 4p + 8 = −4p + 8`) },
      { say: 'Mínusz 4p plusz 8 egyenlő nulla, ebből p egyenlő 2. Ekkor az egyenlet x négyzet plusz 4x plusz 4 egyenlő nulla, az x plusz 2 a négyzeten. Egy gyök: mínusz 2.', show: sor('blue', '3', `−4p + 8 = 0  ⟶  p = 2:   ${N('x')} + 4x + 4 = ${N('(x + 2)')} = 0  ⟶  x = −2`) },
      { say: 'Tehát két jó érték van: p egyenlő 1 és p egyenlő 2.', show: valasz('p = <b>1</b>   vagy   p = <b>2</b>') },
      { say: 'A szöveg számít! Ha a feladat azt írja, hogy az egyenletnek, akkor az a egyenlő nulla esetet is vizsgálni kell. Ha azt, hogy a másodfokú egyenletnek, akkor nem.', show: jegyzet('„az egyenletnek” ⟶ az a(p) = 0 esetet is meg kell vizsgálni!') },
    ] },
    // 12
    { kicker: 'Paraméter', title: 'A gyökök előjele', steps: [
      { say: 'Gyökök kiszámolása nélkül az előjelüket is megtudhatod. Két különböző pozitív gyökhöz három feltétel kell: D pozitív, a szorzat pozitív, az összeg pozitív.',
        show: kiemelt('purple', 'Két különböző pozitív gyök', `D &gt; 0,      ${X1}${X2} = ${tort('c', 'a')} &gt; 0,      ${X1} + ${X2} = −${tort('b', 'a')} &gt; 0`) },
      { say: 'Két különböző negatív gyöknél ugyanez, csak az összeg legyen negatív.', show: sor('blue', '−', `két negatív gyök:   D &gt; 0,   ${X1}${X2} &gt; 0,   ${X1} + ${X2} &lt; 0`) },
      { say: 'Ellentétes előjelű gyököknél elég egyetlen feltétel: a szorzat negatív.', show: sor('amber', '±', `ellentétes előjelű gyökök:   ${X1}${X2} = ${tort('c', 'a')} &lt; 0   (ekkor D &gt; 0 automatikusan)`) },
      { say: 'Ilyenkor ugyanis a és c ellentétes előjelű, a mínusz 4ac pozitív, így a D is. Azonos előjelnél viszont a D feltétel kell! Az x négyzet mínusz 2x plusz 5-nél az összeg és a szorzat is pozitív, mégsincs gyök, mert D negatív.',
        show: jegyzet(`${N('x')} − 2x + 5: S = 2 &gt; 0, P = 5 &gt; 0, de D = −16: nincs gyök! A D-t nem szabad kihagyni.`) },
    ] },
    // 13
    { kicker: 'Paraméter', title: 'Két különböző pozitív gyök: példa', steps: [
      { say: 'Példa: mely m-re van az x négyzet mínusz 2-szer m mínusz 1 x, plusz m négyzet mínusz 3 egyenlő nulla egyenletnek két különböző pozitív gyöke? A diszkrimináns: 16 mínusz 8m, pozitív, ha m kisebb 2-nél.',
        show: [{ ...A.abra('s', SZAMEGYENES, 'számegyenes három feltétellel és a metszetükkel'), teljes: true }, sor('blue', '1', `D = 4${N('(m − 1)')} − 4(${N('m')} − 3) = 16 − 8m &gt; 0   ⟶   m &lt; 2`), cs('s', { mutat: ['r1'] })] },
      { say: 'A szorzat m négyzet mínusz 3, pozitív, ha m kisebb mínusz gyök 3-nál vagy nagyobb gyök 3-nál.', show: [sor('purple', '2', `${X1}${X2} = ${N('m')} − 3 &gt; 0   ⟶   m &lt; −√3   vagy   m &gt; √3`), cs('s', { mutat: ['r2'] })] },
      { say: 'Az összeg 2-szer m mínusz 1, pozitív, ha m nagyobb 1-nél.', show: [sor('amber', '3', `${X1} + ${X2} = 2(m − 1) &gt; 0   ⟶   m &gt; 1`), cs('s', { mutat: ['r3'] })] },
      { say: 'A három feltétel metszete: m gyök 3 és 2 között. Próba m egyenlő 1,8-cal: a gyökök körülbelül 1,43 és 0,17, mindkettő pozitív.', show: [cs('s', { mutat: ['r4'] }), valasz('√3 &lt; m &lt; 2      (próba: m = 1,8 → x ≈ 1,43 és 0,17 ✓)')] },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a levezetésben nem mondod ki, hogy a nem nulla, és ezért oszthatsz vele.', show: sor('red', '1', 'levezetés: „a ≠ 0, ezért oszthatunk” – mondd ki!') },
      { say: 'A második: negyedfokúnál nem zárod ki a negatív u-t, vagy egy pozitív u-ból csak egy x-et írsz fel.', show: sor('red', '2', `u = ${N('x')} ≥ 0;   u = 4  ⟶  x = <b>±</b>2`) },
      { say: 'A harmadik: az új ismeretlen gyökeinél megállsz. A kérdés az x!', show: sor('red', '3', 'u értékei még nem a megoldások: vissza kell helyettesíteni!') },
      { say: 'A negyedik: paraméteres egyenletnél kimarad az a egyenlő nulla eset.', show: sor('red', '4', 'a(p) = 0: elsőfokú egyenlet – külön vizsgálni!') },
      { say: 'Az ötödik: Viète használata előtt nem nézed meg, hogy van-e egyáltalán valós gyök.', show: sor('red', '5', 'Viète csak D ≥ 0 esetén – előbb a diszkrimináns!') },
    ] },
    // 15
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A megoldóképlet teljes négyzetté alakítással jön: osztás a-val, teljes négyzet, diszkusszió, gyökvonás plusz-mínusszal.', show: sor('blue', '1', 'levezetés: : a  ⟶  teljes négyzet  ⟶  D előjele  ⟶  ±√') },
      { say: 'A Viète-formulák a megoldóképletből vagy a gyöktényezős alakból igazolhatók. Velük szimmetrikus kifejezéseket számolsz.', show: sor('purple', '2', `${N(X1)} + ${N(X2)} = ${N('S')} − 2P,      ${tort('1', X1)} + ${tort('1', X2)} = ${tort('S', 'P')}`) },
      { say: 'Ismétlődő kifejezésnél új ismeretlen, a kikötéssel együtt, és a végén vissza az x-hez.', show: sor('green', '3', `u = ${N('x')} ≥ 0,   u = x + 1/x,   u = ${N('x')} − 2x …   ⟶   vissza az x-hez`) },
      { say: 'Paraméteres egyenletnél először az a egyenlő nulla eset, utána a diszkrimináns, és ha kell, a gyökök előjele.', show: sor('amber', '4', 'a(p) = 0  ⟶  D(p)  ⟶  S és P előjele') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
