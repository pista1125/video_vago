// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat (2024. máj. 1. b), 2022. máj. 1. a), 2021. okt. 1. a), 2024. okt. 2. b), 2026. máj. 2. c),
// 2025. máj. 2. b), 2025. máj. 9. c); a pontozás a javítási-értékelési útmutatóból), egy saját gyakorló feladat és a házi kihívás (gyakorló).
// Az emelt tananyag példáit és a 4.3 E videó feladatait (2020. okt. 6. a), b), influenza, decibel) nem ismétli; a kávés feladat c) része a 6.1 E videóban van.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 27.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const U1 = 'u<sub>1</sub>', U2 = 'u<sub>2</sub>', U12 = 'u<sub>1,2</sub>';
const LILA = { tone: 'purple' }, LILAUJ = { uj: true, tone: 'purple' };   // a második rész sorai
const KI = { jel: '&lt;' }, NA = { jel: '&gt;' }, KB = { jel: '≈' };
const ELVET = (html) => sor('red', '✗', html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
// a kártya külön dián, a megoldás a következőn
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const OTLET = (say, html) => ({ say, show: kiemelt('amber', 'Ötlet', html) });

module.exports = {
  id: 'erettsegi_6_6_emelt_exponencialis_egyenletek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Exponenciális egyenletek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted az exponenciális egyenletek emelt szintű eszközeit. Most nyolc feladaton gyakorolunk, hét közülük igazi emelt szintű érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Newton lehűlési törvénye szerint egy forró kávé a szobában egyre hűl. Mikor hűl le pontosan a szoba hőmérsékletére?',
      show: [{ t: 'emoji', e: '☕', at: 0.15 }, { t: 'iras', text: '75 °C → 25 °C: mikor?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Az ötödik feladatnál megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz metszéspont, új ismeretlen, egyenlőtlenség, lehűlés, radioaktív bomlás, populáció, és a végén egy valószínűség.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Új ismeretlen', szo: 'új ismeretlen' }, { html: 'Egyenlőtlenség', szo: 'egyenlőtlenség' },
        { html: 'Képletes modellek', szo: 'lehűlés' }, { html: 'Valószínűség', szo: 'valószínűség' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.6', title: 'Exponenciális egyenletek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két grafikon metszéspontja', steps: [
      KARTYA('Az első feladat 2024 májusából való, 5 pontért. Az f függvény 2 az x mínusz 3-adikon, a g függvény 2 az x-ediken mínusz 7. Hol metszi egymást a két grafikon?', 1, 1, '2024. május · emelt, I. rész, 1. b)', 5,
        `Adott az f és a g függvény:\nf: R → R,  f(x) = ${H(2, 'x − 3')}          g: R → R,  g(x) = ${H(2, 'x')} − 7\nb) A két függvény grafikonját egy számítógépes programmal közös koordináta-rendszerben ábrázoltuk. Határozza meg a két grafikon metszéspontjának koordinátáit!`),
      OTLET('A metszéspontban a két függvényérték egyenlő. Az egyenletben két hatvány van, ugyanazzal a változó résszel: 2 az x-ediken.', `${H(2, 'x − 3')} = ${T(H(2, 'x'), 8)}   ⟶   egy ismeretlen: ${H(2, 'x')}`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A megoldandó egyenlet: 2 az x mínusz 3-adikon egyenlő 2 az x-ediken mínusz 7. A bal oldal 2 az x-ediken per 8, mert 2 a harmadikon az 8.', show: [lev(H(2, 'x − 3'), `${H(2, 'x')} − 7`, `${H(2, 'x − 3')} = ${H(2, 'x')} : 8`), lev(T(H(2, 'x'), '8'), `${H(2, 'x')} − 7`, '· 8')] },
      { say: 'Szorzunk 8-cal. Vigyázz, a jobb oldalon mindkét tagot szorozni kell: 8-szor 2 az x-ediken mínusz 56.', show: lev(H(2, 'x'), `8 · ${H(2, 'x')} − 56`, `− ${H(2, 'x')} + 56`) },
      { say: 'Kivonunk 2 az x-edikent, és hozzáadunk 56-ot: 56 egyenlő 7-szer 2 az x-ediken. Osztunk 7-tel: 8 egyenlő 2 az x-ediken.', show: [lev('56', `7 · ${H(2, 'x')}`, ': 7'), lev('8', H(2, 'x'), `8 = ${H(2, 3)}`)] },
      { say: 'A 8 az 2 a harmadikon. A hatványalapok megegyeznek, és az exponenciális függvény kölcsönösen egyértelmű, ezért a kitevőknek is meg kell egyezniük: x egyenlő 3.', show: [lev(H(2, 3), H(2, 'x')), indok(ALAPOK), lev('3', 'x')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. válasz és pontozás', steps: [
      { say: 'Megvan az x egyenlő 3, de a metszéspontnak második koordinátája is van. Az f 3-ban 2 a nulladikon, vagyis 1. A g 3-ban is 8 mínusz 7, az 1.', show: [valasz('a metszéspont:  <b>M(3; 1)</b>'), ELL('f(3) = 2⁰ = 1,   g(3) = 8 − 7 = 1 ✓')] },
      { say: 'A pontozás: az egyenlet 1, az átalakítás 1, a 2 az x-ediken egyenlő 8 1, az x egyenlő 3 1, a második koordináta 1 pont. Összesen 5.', show: pontok(`egyenlet 1 + ${T(H(2, 'x'), 8)} = ${H(2, 'x')} − 7: 1 + ${H(2, 'x')} = 8: 1 + x = 3: 1 + y = 1: 1 = 5 pont`) },
      { say: 'Tipikus hiba: a metszéspontnak csak az x-koordinátáját adják meg. A pontnak két koordinátája van!', show: jegyzet('Metszéspont = két koordináta: (3; 1), nem csak x = 3.') },
    ] },
    // 5–6
    ...ket({ kicker: '2. feladat', title: 'Új ismeretlen, tört gyökkel', steps: [
      KARTYA('A második 2022 májusából való, 6 pontért. Oldd meg: 9 az x plusz egyediken, plusz 15-ször 3 az x-ediken, egyenlő 6.', 2, 2, '2022. május · emelt, I. rész, 1. a)', 6,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\na)  ${H(9, 'x + 1')} + 15 · ${H(3, 'x')} = 6`),
      { say: 'A 9 az x plusz egyediken az 9-szer 9 az x-ediken, és a 9 az x-ediken a 3 az x-ediken négyzete. Kivonunk 6-ot is, hogy a jobb oldalon 0 legyen.', show: [lev(`${H(9, 'x + 1')} + 15 · ${H(3, 'x')}`, '6', `${H(9, 'x + 1')} = 9 · ${N(`(${H(3, 'x')})`)},   − 6`), lev(`9 · ${N(`(${H(3, 'x')})`)} + 15 · ${H(3, 'x')} − 6`, '0', `u = ${H(3, 'x')} &gt; 0`)] },
      { say: 'Legyen u egyenlő 3 az x-ediken, ami pozitív. Így 9u négyzet plusz 15u mínusz 6 egyenlő 0.', show: lev(`9${N('u')} + 15u − 6`, '0', 'megoldóképlet') },
      { say: 'A megoldóképlet: mínusz 15 plusz-mínusz gyök alatt 225 plusz 216, osztva 18-cal. A gyök alatt 441 van, a gyöke 21.', show: [lev(U12, T('−15 ± √(225 + 216)', '18'), '√441 = 21'), lev(U12, T('−15 ± 21', '18'))] },
      { say: 'Plusszal 6 per 18, az egyharmad. Mínusszal mínusz 36 per 18, az mínusz 2.', show: [lev(U1, T('1', '3')), lev(U2, '−2')] },
    ] }),
    // 7
    { kicker: '2. feladat', title: '2. visszahelyettesítés és pontozás', steps: [
      { say: 'Térjünk vissza az x-re! A 3 az x-ediken egyenlő mínusz 2 lehetetlen, mert 3 minden hatványa pozitív.', show: ELVET(`${H(3, 'x')} = −2:  nincs megoldás, mert ${H(3, 'x')} &gt; 0`) },
      { say: 'Marad a 3 az x-ediken egyenlő egyharmad. Az egyharmad az 3 a mínusz elsőn.', show: [lev(H(3, 'x'), T('1', '3'), `${T('1', '3')} = ${H(3, '−1')}`), lev(H(3, 'x'), H(3, '−1'))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő mínusz 1.', show: [indok(ALAPOK), lev('x', '−1')] },
      { say: 'Ellenőrzés: 9 a nulladikon 1, plusz 15 harmad, az 5, összesen 6.', show: [valasz('x = <b>−1</b>'), ELL(`x = −1 → ${H(9, 0)} + 15 · ${T('1', '3')} = 1 + 5 = 6 ✓`)] },
      { say: 'Pontozás: az átalakítás 1, a másodfokú alak 1, a két gyök 1, a mínusz 2 elvetése 1, az x egyenlő mínusz 1 1, az ellenőrzés 1 pont. Összesen 6.', show: pontok('9 · 9ˣ + 15 · 3ˣ − 6 = 0: 1 + másodfokú 3ˣ-ben: 1 + 3ˣ = −2 vagy 1/3: 1 + az első nem lehetséges: 1 + x = −1: 1 + ellenőrzés 1 = 6 pont') },
    ] },
    // 8–9
    ...ket({ kicker: '3. feladat', title: 'Kibontás, aztán új ismeretlen', steps: [
      KARTYA('A harmadik 2021 októberéből való, 7 pontért: 2 az x-ediken mínusz 3, a négyzeten, egyenlő 2 az x plusz egyediken plusz 9.', 3, 2, '2021. október · emelt, I. rész, 1. a)', 7,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${N(`(${H(2, 'x')} − 3)`)} = ${H(2, 'x + 1')} + 9`),
      { say: 'Bontsuk ki a bal oldalt a nevezetes azonossággal, és írjuk a 2 az x plusz egyediket 2-szer 2 az x-ediken alakba.', show: [lev(N(`(${H(2, 'x')} − 3)`), `${H(2, 'x + 1')} + 9`, 'zárójelbontás'), lev(`${N(`(${H(2, 'x')})`)} − 6 · ${H(2, 'x')} + 9`, `2 · ${H(2, 'x')} + 9`, `− 2 · ${H(2, 'x')} − 9`)] },
      { say: 'Ez 2 az x-edikenben másodfokú. Kivonjuk a jobb oldalt: 2 az x-ediken a négyzeten, mínusz 8-szor 2 az x-ediken, egyenlő 0.', show: lev(`${N(`(${H(2, 'x')})`)} − 8 · ${H(2, 'x')}`, '0', `${H(2, 'x')} kiemelése`) },
      { say: 'Mindkét tagban ott van a 2 az x-ediken, kiemeljük. Egy szorzat akkor 0, ha valamelyik tényezője 0.', show: lev(`${H(2, 'x')} · (${H(2, 'x')} − 8)`, '0') },
      { say: 'Az első tényező, a 2 az x-ediken nem lehet 0, mert mindig pozitív.', show: ELVET(`${H(2, 'x')} = 0:  lehetetlen, mert ${H(2, 'x')} &gt; 0`) },
      { say: 'Tehát a zárójel 0. Hozzáadunk 8-at: 2 az x-ediken egyenlő 8, ami 2 a harmadikon.', show: [lev(`${H(2, 'x')} − 8`, '0', '+ 8', LILA), lev(H(2, 'x'), '8', `8 = ${H(2, 3)}`, LILA)] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 3.', show: [lev(H(2, 'x'), H(2, 3), null, LILA), indok(ALAPOK), lev('x', '3', null, LILA)] },
    ] }),
    // 10
    { kicker: '3. feladat', title: '3. válasz és pontozás', steps: [
      { say: 'Ellenőrzés: a bal oldal 8 mínusz 3 a négyzeten, az 25. A jobb oldal 16 plusz 9, az is 25.', show: [valasz('x = <b>3</b>'), ELL(`x = 3 → ${N('(8 − 3)')} = 25,   ${H(2, 4)} + 9 = 25 ✓`)] },
      { say: 'Pontozás: a kibontás és az átírás 2 pont, a másodfokú alak 1, a nullára rendezés 1, a két eset 1, az x egyenlő 3 1, az ellenőrzés 1 pont. Összesen 7. Itt nem kell megoldóképlet, elég a kiemelés!', show: pontok('kibontás, 2ˣ⁺¹ = 2 · 2ˣ: 2 + másodfokú 2ˣ-ben: 1 + nullára rendezés 1 + 2ˣ = 0 vagy 8: 1 + x = 3: 1 + ellenőrzés 1 = 7 pont') },
    ] },
    // 11–12
    ...ket({ kicker: '4. feladat', title: 'Exponenciális egyenlőtlenség', steps: [
      KARTYA('A negyedik egy gyakorló feladat: 4 az x-ediken, mínusz 3-szor 2 az x plusz egyediken, plusz 8 kisebb, mint 0.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenlőtlenséget!\n${H(4, 'x')} − 3 · ${H(2, 'x + 1')} + 8 &lt; 0`),
      { say: 'Az eltolt kitevőt szétbontjuk: 3-szor 2 az x plusz egyediken az 6-szor 2 az x-ediken.', show: [lev(`${H(4, 'x')} − 3 · ${H(2, 'x + 1')} + 8`, '0', `${H(2, 'x + 1')} = 2 · ${H(2, 'x')}`, KI), lev(`${H(4, 'x')} − 6 · ${H(2, 'x')} + 8`, '0', `u = ${H(2, 'x')} &gt; 0`, KI)] },
      { say: 'Legyen u egyenlő 2 az x-ediken, ami pozitív: u négyzet mínusz 6u plusz 8 kisebb 0-nál.', show: lev(`${N('u')} − 6u + 8`, '0', null, KI) },
      { say: 'Megkeressük a zérushelyeket. A megoldóképlet: 6 plusz-mínusz gyök alatt 36 mínusz 32, osztva 2-vel. A gyök alatt 4 van, a gyöke 2.', show: [lev(U12, T('6 ± √(36 − 32)', '2'), '√4 = 2', LILAUJ), lev(U12, T('6 ± 2', '2'), null, LILA)] },
      { say: 'A gyökök: 2 és 4.', show: [lev(U1, '2', null, LILA), lev(U2, '4', null, LILA)] },
      { say: 'A parabola felfelé nyílik, tehát a két gyök között negatív: u 2 és 4 között van. Ez az intervallum eleve pozitív, nem kell semmit elvetni.', show: sor('green', '•', 'felfelé nyíló parabola   ⟶   2 &lt; u &lt; 4') },
    ] }),
    // 13
    { kicker: '4. feladat', title: '4. visszahelyettesítés', steps: [
      { say: 'Visszahelyettesítünk: 2 az x-ediken 2 és 4 között van. Írjuk mindkét szélét 2 hatványaként: 2 az elsőn és 2 a négyzeten.', show: [lev(`2 &lt; ${H(2, 'x')}`, '4', `2 = ${H(2, 1)},   4 = ${H(2, 2)}`, KI), lev(`${H(2, 1)} &lt; ${H(2, 'x')}`, H(2, 2), null, KI)] },
      { say: 'Az alap 2, nagyobb 1-nél, az exponenciális függvény szigorúan növekvő, ezért a relációjel marad: x 1 és 2 között van.', show: [indok('Az alap 2 &gt; 1, ezért a relációjel marad:'), lev('1 &lt; x', '2', null, KI)] },
      { say: 'Ellenőrzés x egyenlő 1,5-del: 8 mínusz 6-szor 2 gyök 2 plusz 8, az kb. mínusz 0,97, negatív. A végpontokban pontosan 0, ezért azok nem tartoznak bele.', show: [valasz('<b>1 &lt; x &lt; 2</b>,   azaz   x ∈ ]1; 2['), ELL('x = 1,5 → 8 − 6 · 2,83 + 8 ≈ −0,97 &lt; 0 ✓;   x = 1 és x = 2: pontosan 0')] },
      { say: 'Tipikus hiba: valaki a 2 az x plusz egyedikent u-nak veszi, és u négyzet mínusz 3u plusz 8-at ír fel. Annak nincs is valós gyöke!', show: jegyzet(`3 · ${H(2, 'x + 1')} = 6u,   nem 3u!`) },
    ] },
    // 14
    { kicker: '5. feladat', title: 'A kávé lehűlése', steps: [
      KARTYA('Az ötödik 2024 októberéből való, 4 pontért. A kávés képletet a 6.1-es emelt videóból ismerheted, ott a szoba hőmérsékletét kerestük. Most az időt: mikor hűl le a 75 fokos kávé 25,5 fokra?', 5, 2, '2024. október · emelt, I. rész, 2. b)', 4,
        `Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le:   T(t) = H + (T(0) − H) · ${H(2, 'ct')}.\nA képletben T(t) a folyadék hőmérséklete a vizsgálat kezdetétől számított t perc elteltével, H a szoba (állandónak tekinthető) hőmérséklete, T(0) a folyadék kezdeti hőmérséklete (T(0) &gt; H), c pedig a lehűlő folyadékot jellemző konstans.\nEgy csésze 75 °C-os kávét beviszünk egy 25 °C hőmérsékletű szobába. A kávéra jellemző c érték –0,209.\nb) A vizsgálat kezdetétől számítva mennyi idő múlva hűl le a kávé 25,5 °C hőmérsékletűre?`),
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Behelyettesítünk: 25,5 egyenlő 25 plusz 50-szer 2 a mínusz 0,209 t-ediken. Kivonunk 25-öt.', show: lev('25,5', `25 + 50 · ${H(2, '−0,209t')}`, '− 25') },
      { say: 'Fél egyenlő 50-szer a hatvány. Osztunk 50-nel: 0,01 egyenlő 2 a mínusz 0,209 t-ediken.', show: [lev('0,5', `50 · ${H(2, '−0,209t')}`, ': 50'), lev('0,01', H(2, '−0,209t'), 'a logaritmus definíciója')] },
      { say: 'A kitevő a 2-es alapú logaritmus 0,01, ami kb. mínusz 6,644.', show: [lev('log<sub>2</sub> 0,01', '−0,209t'), lev('−6,644', '−0,209t', ': (−0,209)', KB)] },
      { say: 'Osztunk mínusz 0,209-cel: t kb. 31,8.', show: lev('31,8', 't', 'perc', KB) },
      { say: 'Tehát kb. 32 perc múlva hűl le 25,5 fokra. Pontozás: az egyenlet 1, a rendezés 1, a logaritmus 1, a válasz 1 pont.', show: [valasz('kb. <b>32 perc</b> múlva'), pontok('egyenlet 1 + 2<sup>−0,209t</sup> = 0,01: 1 + log₂ 0,01 ≈ −6,644: 1 + t ≈ 31,8 ≈ 32 perc: 1 = 4 pont')] },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kávé', steps: [
      { say: 'És a videó eleji kérdés! Mikor hűl le pontosan 25 fokra? Most 25 kerül a bal oldalra. Kivonunk 25-öt.', show: lev('25', `25 + 50 · ${H(2, '−0,209t')}`, '− 25') },
      { say: 'Nulla egyenlő 50-szer a hatvány. Osztunk 50-nel: a 2 a mínusz 0,209 t-ediken egyenlő 0 lenne.', show: [lev('0', `50 · ${H(2, '−0,209t')}`, ': 50'), lev('0', H(2, '−0,209t'))] },
      { say: 'De a hatvány soha nem nulla, mindig pozitív! Ennek az egyenletnek nincs megoldása.', show: ELVET(`nincs megoldás, mert ${H(2, '−0,209t')} &gt; 0`) },
      { say: 'A modell szerint a kávé soha nem éri el pontosan a szoba hőmérsékletét, csak egyre jobban megközelíti. A valóságban persze egy-két óra múlva már nem tudod megkülönböztetni.', show: jegyzet('A modellben a kávé <b>soha</b> nem hűl le pontosan 25 °C-ra: ' + H(2, 'ct') + ' &gt; 0.') },
    ] },
    // 17–18
    ...ket({ kicker: '6. feladat', title: 'A stroncium-90', steps: [
      KARTYA('A hatodik 2026 májusából való, 5 pontért. A stroncium-90 felezési ideje kb. 29 év. Melyik évben kerülhetett 50 gramm a környezetbe, ha 2026-ban 33,3 gramm maradt belőle?', 6, 3, '2026. május · emelt, I. rész, 2. c)', 5,
        `A stroncium-90 felezési ideje körülbelül 29 év, tehát az m gramm tömegű stroncium-90 tömege (a radioaktív bomlás következtében) 29 év alatt ${T('m', '2')} grammra, t év alatt pedig   f(t) = m · ${H('0,5', 't/29')}   grammra csökken.\nc) Melyik évben kerülhetett 50 gramm stroncium-90 a környezetbe, ha 2026-ban 33,3 gramm maradt belőle?`),
      { say: 'Jelölje t a környezetbe kerülés óta 2026-ig eltelt évek számát. Ekkor 33,3 egyenlő 50-szer 0,5 a t per 29-ediken. Osztunk 50-nel: 0,666 egyenlő 0,5 a t per 29-ediken.', show: [lev('33,3', `50 · ${H('0,5', 't/29')}`, ': 50'), lev('0,666', H('0,5', 't/29'), 'a logaritmus definíciója')] },
      { say: 'A kitevő a logaritmus: t per 29 egyenlő a 0,5-ös alapú logaritmus 0,666. Szorzunk 29-cel.', show: lev('log<sub>0,5</sub> 0,666', T('t', '29'), '· 29') },
      { say: 'Számológéppel: 29-szer lg 0,666 per lg 0,5, az kb. 17.', show: [lev(`29 · ${T('lg 0,666', 'lg 0,5')}`, 't'), lev('17', 't', 'év', KB)] },
      { say: 'Figyeld meg: a számláló és a nevező is negatív, a hányados pozitív. 2026 mínusz 17, az 2009.', show: [valasz('<b>2009</b>-ben kerülhetett a környezetbe'), ELL(`50 · ${H('0,5', '17/29')} ≈ 33,3 ✓`)] },
      { say: 'A pontozás: az egyenlet 1, a rendezés 1, a logaritmus 1, a t kb. 17 1, az évszám 1 pont.', show: pontok('egyenlet 1 + 0,666 = 0,5<sup>t/29</sup>: 1 + t/29 = log₀,₅ 0,666: 1 + t ≈ 17: 1 + 2009: 1 = 5 pont') },
    ] }),
    // 19
    { kicker: '7. feladat', title: 'Populáció a szigeten', steps: [
      KARTYA('A hetedik 2025 májusából való, 7 pontért. Egy populáció egyedszámát a P t egyenlő E per 1 plusz k-szor 2 a mínusz ct-ediken képlet írja le. Az eltartóképesség 1500, kezdetben 200, öt év múlva 350 egyed volt. Mennyi k és c?', 7, 3, '2025. május · emelt, I. rész, 2. b)', 7,
        `Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg:   P(t) = ${T('E', `1 + k · ${H(2, '−ct')}`)}.\nA képletben P(t) az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított t év elteltével, E, k és c pedig az adott faj populációjára jellemző pozitív állandók: E a sziget eltartóképessége (a becsült maximális egyedszám, amit a sziget el tud tartani), k a populáció kezdeti méretétől, c pedig a populáció növekedési sebességétől függő állandó.\nb) Egy rágcsálófaj esetén a sziget eltartóképessége 1500 egyed. Határozza meg az erre a populációra jellemző k és c állandók értékét, ha a vizsgálat kezdetekor 200, öt évvel később pedig 350 egyedből állt a populáció!`),
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás – a k állandó', steps: [
      OTLET('Két adat, két ismeretlen. A t egyenlő 0-nál a hatvány 1, így abból k jön ki. Utána a t egyenlő 5-ből c.', `P(0) = 200  ⟶  k          P(5) = 350  ⟶  c`),
      { say: 'P 0-ban 2 a nulladikon 1, tehát 1500 per 1 plusz k egyenlő 200. Szorzunk a nevezővel.', show: [lev(T('1500', '1 + k'), '200', '· (1 + k)'), lev('1500', '200 · (1 + k)', ': 200')] },
      { say: 'Osztunk 200-zal: 7,5 egyenlő 1 plusz k. Kivonunk 1-et: k egyenlő 6,5.', show: [lev('7,5', '1 + k', '− 1'), lev('6,5', 'k')] },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás – a c állandó', steps: [
      { say: 'P 5-ben: 1500 per 1 plusz 6,5-ször 2 a mínusz 5c-ediken egyenlő 350. Szorzunk a nevezővel, és osztunk 350-nel. Az 1500 per 350 egyszerűsítve 30 per 7.', show: [lev(T('1500', `1 + 6,5 · ${H(2, '−5c')}`), '350', '· nevező,   : 350'), lev(T('30', '7'), `1 + 6,5 · ${H(2, '−5c')}`, '− 1')] },
      { say: 'Kivonunk 1-et: 23 per 7. Osztunk 6,5-del: a 2 a mínusz 5c-ediken kb. 0,5055.', show: [lev(T('23', '7'), `6,5 · ${H(2, '−5c')}`, ': 6,5'), lev('0,5055', H(2, '−5c'), 'a logaritmus definíciója', KB)] },
      { say: 'A kitevő: mínusz 5c egyenlő a 2-es alapú logaritmus 0,5055, kb. mínusz 0,9842. Osztunk mínusz 5-tel: c kb. 0,197.', show: [lev('log<sub>2</sub> 0,5055', '−5c', null, KB), lev('−0,9842', '−5c', ': (−5)', KB), lev('0,197', 'c', null, KB)] },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. válasz és pontozás', steps: [
      { say: 'Ellenőrzés: k egyenlő 6,5-tel és c egyenlő 0,197-tel P 5-ben kb. 350.', show: [valasz('k = <b>6,5</b>,   c ≈ <b>0,197</b>'), ELL('P(5) = 1500 / (1 + 6,5 · 2<sup>−0,985</sup>) ≈ 350 ✓')] },
      { say: 'A pontozás: P 0 felírása 1, k 1, P 5 felírása 1, az átrendezés 1, a 0,5055 1, a logaritmus 1, a c 1 pont. Összesen 7.', show: pontok('P(0) 1 + k = 6,5: 1 + P(5) 1 + 1 + 6,5 · 2<sup>−5c</sup> = 30/7: 1 + 2<sup>−5c</sup> ≈ 0,5055: 1 + −5c ≈ −0,9842: 1 + c ≈ 0,197: 1 = 7 pont') },
    ] },
    // 23
    { kicker: '8. feladat', title: 'Van benne 7-es?', steps: [
      KARTYA('Az utolsó 2025 májusából való, 7 pontért. Az n jegyű pozitív egészek közül egyet véletlenszerűen választva 0,99-nél nagyobb a valószínűsége, hogy van benne 7-es számjegy. Mennyi lehet n? A b) részét a 2.1-es emelt videóban már láttad.', 8, 3, '2025. május · emelt, II. rész, 9. c)', 7,
        'Az n jegyű pozitív egészek közül egyet véletlenszerűen kiválasztva 0,99-nél nagyobb annak a valószínűsége, hogy a kiválasztott szám tartalmaz 7-es számjegyet.\nc) Határozza meg n lehetséges értékeit!'),
      OTLET('Komplementer: számold meg, hány n jegyű számban nincs 7-es! Az első jegy 8-féle lehet, mert se 0, se 7 nem lehet; a többi 9-féle.', `P(nincs 7-es) = ${T(`8 · ${H(9, 'n − 1')}`, `9 · ${H(10, 'n − 1')}`)} = ${T('8', '9')} · ${H('0,9', 'n − 1')}`),
    ] },
    // 24
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Komplementer módszerrel: annak a valószínűsége, hogy van 7-es, 1 mínusz nyolc kilenced szorozva 0,9 az n mínusz egyediken.', show: sor('blue', '•', `P(van 7-es) = 1 − ${T('8', '9')} · ${H('0,9', 'n − 1')}`) },
      { say: 'Ez legyen nagyobb 0,99-nél. Kivonunk 1-et, a jobb oldalon mínusz 0,01 marad.', show: [lev(`1 − ${T('8', '9')} · ${H('0,9', 'n − 1')}`, '0,99', '− 1', NA), lev(`−${T('8', '9')} · ${H('0,9', 'n − 1')}`, '−0,01', `: (−${T('8', '9')}),  a jel megfordul`, NA)] },
      { say: 'Osztunk mínusz nyolc kilenceddel. Negatív számmal osztunk, a relációjel megfordul: 0,9 az n mínusz egyediken kisebb, mint 9 per 800.', show: lev(H('0,9', 'n − 1'), T('9', '800'), null, KI) },
      { say: 'Az alap 0,9, kisebb 1-nél! A 0,9-es alapú logaritmusfüggvény szigorúan csökkenő, ezért a reláció megint megfordul: n mínusz 1 nagyobb, mint a 0,9-es alapú logaritmus 9 per 800.', show: [indok('Az alap 0,9 &lt; 1, a logaritmusfüggvény csökkenő, ezért a relációjel megfordul:'), lev('n − 1', `log<sub>0,9</sub> ${T('9', '800')}`, '+ 1', NA)] },
      { say: 'Hozzáadunk 1-et, és kiszámoljuk: n nagyobb, mint kb. 43,59. Mivel n természetes szám, n legalább 44.', show: [lev('n', `1 + log<sub>0,9</sub> ${T('9', '800')} ≈ 43,59`, null, NA), valasz('<b>n ≥ 44</b>')] },
    ] },
    // 25
    { kicker: '8. feladat', title: '8. ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: n egyenlő 43-nál a valószínűség kb. 0,9894, ez még kevés. n egyenlő 44-nél kb. 0,9904, ez már elég.', show: ELL('n = 43: ≈ 0,9894 &lt; 0,99;   n = 44: ≈ 0,9904 &gt; 0,99 ✓') },
      { say: 'A pontozás: a komplementer 1, a nincs 7-es valószínűsége 1, az egyenlőtlenség 1, a rendezés 1, a monotonitás és a fordulás 1, a 43,59 1, és az n legalább 44 1 pont. Ha logaritmussal osztasz, vigyázz: az lg 0,9 negatív, a reláció ott is fordul!', show: pontok('komplementer 1 + (8/9) · 0,9ⁿ⁻¹: 1 + egyenlőtlenség 1 + 0,9ⁿ⁻¹ &lt; 9/800: 1 + csökkenő, fordul: 1 + 43,59: 1 + n ≥ 44: 1 = 7 pont') },
    ] },
    // 26
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Ha bevezetsz egy új ismeretlent, rögtön írd mellé: u pozitív. A nem pozitív gyököt indoklással vesd el.', show: sor('blue', '1', 'u = aˣ &gt; 0 – a negatív vagy nulla u-t indoklással vesd el') },
      { say: 'Az eltolt kitevőt mindig bontsd szét, mielőtt helyettesítesz.', show: sor('green', '2', `${H(2, 'x + 1')} = 2u,   ${H(9, 'x + 1')} = 9${N('u')}`) },
      { say: 'Képletes feladatnál előbb rendezd a hatványt egyedül egy oldalra, csak utána logaritmálj.', show: sor('purple', '3', 'előbb: hatvány = szám,   utána: logaritmus') },
      { say: 'Egyenlőtlenségnél figyelj az alapra és a negatív logaritmussal való osztásra.', show: sor('red', '4', 'alap &lt; 1, vagy osztás lg 0,9-del: a reláció megfordul') },
    ] },
    // 27
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: mely valós p értékekre van a 4 az x-ediken mínusz 2 az x plusz 3-adikon plusz p egyenlő 0 egyenletnek két különböző valós megoldása?',
        show: telj({ t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Mely valós p paraméterek esetén van az alábbi egyenletnek két különböző valós megoldása?\n${H(4, 'x')} − ${H(2, 'x + 3')} + p = 0` }) },
      { say: 'Segítség: a 2 az x plusz 3-adikon az 8u. Két különböző pozitív u-gyök kell: diszkrimináns, összeg, szorzat.', show: jegyzet(`u = ${H(2, 'x')} &gt; 0:   ${N('u')} − 8u + p = 0   –   D &gt; 0,  u₁ + u₂ &gt; 0,  u₁u₂ &gt; 0`) },
      { say: 'Az eredményt ellenőrizd az emelt tananyag paraméteres diája alapján! Ezzel az exponenciális egyenletek emelt szinten is a zsebedben vannak. Szia!', show: eredmeny('Megvannak az exponenciális egyenletek emelt szinten is! 💪') },
    ] },
  ],
};
