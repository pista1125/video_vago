// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét hivatalos (OH) emelt szintű feladat (2024. máj. 1. b), 2022. máj. 1. a), 2021. okt. 1. a), 2024. okt. 2. b), 2026. máj. 2. c),
// 2025. máj. 2. b), 2025. máj. 9. c); a pontozás a javítási-értékelési útmutatóból), egy saját gyakorló feladat és a házi kihívás (gyakorló).
// Az emelt tananyag példáit és a 4.3 E videó feladatait (2020. okt. 6. a), b), influenza, decibel) nem ismétli; a kávés feladat c) része a 6.1 E videóban van.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ELVET = (html) => sor('red', '✗', html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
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
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A megoldandó egyenlet: 2 az x mínusz 3-adikon egyenlő 2 az x-ediken mínusz 7.', show: sor('blue', '1', `${H(2, 'x − 3')} = ${H(2, 'x')} − 7`) },
      { say: 'A bal oldal 2 az x-ediken per 8.', show: sor('blue', '2', `${T(H(2, 'x'), '8')} = ${H(2, 'x')} − 7`) },
      { say: 'Szorzunk 8-cal és rendezünk: 7-szer 2 az x-ediken egyenlő 56, tehát 2 az x-ediken egyenlő 8.', show: sor('green', '3', `${H(2, 'x')} = 8 · ${H(2, 'x')} − 56   ⟶   7 · ${H(2, 'x')} = 56   ⟶   ${H(2, 'x')} = 8`) },
      { say: 'Így x egyenlő 3, és a második koordináta f 3-ban 2 a nulladikon, vagyis 1. A g 3-ban is 8 mínusz 7, az 1.', show: [valasz('a metszéspont:  <b>M(3; 1)</b>'), ELL('f(3) = 2⁰ = 1,   g(3) = 8 − 7 = 1 ✓')] },
      { say: 'A pontozás: az egyenlet 1, az átalakítás 1, a 2 az x-ediken egyenlő 8 1, az x egyenlő 3 1, a második koordináta 1 pont. Összesen 5.', show: pontok(`egyenlet 1 + ${T(H(2, 'x'), 8)} = ${H(2, 'x')} − 7: 1 + ${H(2, 'x')} = 8: 1 + x = 3: 1 + y = 1: 1 = 5 pont`) },
      { say: 'Tipikus hiba: a metszéspontnak csak az x-koordinátáját adják meg. A pontnak két koordinátája van!', show: jegyzet('Metszéspont = két koordináta: (3; 1), nem csak x = 3.') },
    ] },
    // 3
    ...ket({ kicker: '2. feladat', title: 'Új ismeretlen, tört gyökkel', steps: [
      KARTYA('A második 2022 májusából való, 6 pontért. Oldd meg: 9 az x plusz egyediken, plusz 15-ször 3 az x-ediken, egyenlő 6.', 2, 2, '2022. május · emelt, I. rész, 1. a)', 6,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\na)  ${H(9, 'x + 1')} + 15 · ${H(3, 'x')} = 6`),
      { say: 'A 9 az x plusz egyediken az 9-szer 9 az x-ediken, és a 9 az x-ediken a 3 az x-ediken négyzete.', show: sor('blue', '1', `9 · ${H(9, 'x')} + 15 · ${H(3, 'x')} − 6 = 0   ⟶   9 · ${N(`(${H(3, 'x')})`)} + 15 · ${H(3, 'x')} − 6 = 0`) },
      { say: 'u egyenlő 3 az x-ediken, ami pozitív: 9u négyzet plusz 15u mínusz 6 egyenlő 0. A gyökök: mínusz 2 és egyharmad.', show: sor('green', '2', `u = ${H(3, 'x')} &gt; 0:   9${N('u')} + 15u − 6 = 0   ⟶   u = −2   vagy   u = ${T('1', '3')}`) },
      { say: 'A 3 az x-ediken egyenlő mínusz 2 lehetetlen. A 3 az x-ediken egyenlő egyharmadból x egyenlő mínusz 1.', show: [ELVET(`${H(3, 'x')} = −2:  nincs megoldás`), sor('purple', '3', `${H(3, 'x')} = ${T('1', '3')} = ${H(3, '−1')}   ⟶   x = −1`)] },
      { say: 'Ellenőrzés: 9 a nulladikon 1, plusz 15 harmad, az 5, összesen 6.', show: [valasz('x = <b>−1</b>'), ELL(`x = −1 → ${H(9, 0)} + 15 · ${T('1', '3')} = 1 + 5 = 6 ✓`)] },
      { say: 'Pontozás: az átalakítás 1, a másodfokú alak 1, a két gyök 1, a mínusz 2 elvetése 1, az x egyenlő mínusz 1 1, az ellenőrzés 1 pont. Összesen 6.', show: pontok('9 · 9ˣ + 15 · 3ˣ − 6 = 0: 1 + másodfokú 3ˣ-ben: 1 + 3ˣ = −2 vagy 1/3: 1 + az első nem lehetséges: 1 + x = −1: 1 + ellenőrzés 1 = 6 pont') },
    ] }),
    // 4
    ...ket({ kicker: '3. feladat', title: 'Kibontás, aztán új ismeretlen', steps: [
      KARTYA('A harmadik 2021 októberéből való, 7 pontért: 2 az x-ediken mínusz 3, a négyzeten, egyenlő 2 az x plusz egyediken plusz 9.', 3, 2, '2021. október · emelt, I. rész, 1. a)', 7,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${N(`(${H(2, 'x')} − 3)`)} = ${H(2, 'x + 1')} + 9`),
      { say: 'Bontsuk ki a bal oldalt a nevezetes azonossággal, és írjuk a 2 az x plusz egyediket 2-szer 2 az x-ediken alakba.', show: sor('blue', '1', `${N(`(${H(2, 'x')})`)} − 6 · ${H(2, 'x')} + 9 = 2 · ${H(2, 'x')} + 9`) },
      { say: 'Ez 2 az x-edikenben másodfokú. Nullára rendezve: 2 az x-ediken a négyzeten, mínusz 8-szor 2 az x-ediken, egyenlő 0.', show: sor('green', '2', `${N(`(${H(2, 'x')})`)} − 8 · ${H(2, 'x')} = 0   ⟶   ${H(2, 'x')} · (${H(2, 'x')} − 8) = 0`) },
      { say: 'Kiemeléssel: 2 az x-ediken egyenlő 0, vagy 2 az x-ediken egyenlő 8. Az első lehetetlen, mert 2 az x-ediken mindig pozitív. A másodikból x egyenlő 3.', show: [ELVET(`${H(2, 'x')} = 0:  lehetetlen, mert ${H(2, 'x')} &gt; 0`), sor('purple', '3', `${H(2, 'x')} = 8   ⟶   x = 3`)] },
      { say: 'Ellenőrzés: a bal oldal 8 mínusz 3 a négyzeten, az 25. A jobb oldal 16 plusz 9, az is 25.', show: [valasz('x = <b>3</b>'), ELL(`x = 3 → ${N('(8 − 3)')} = 25,   ${H(2, 4)} + 9 = 25 ✓`)] },
      { say: 'Pontozás: a kibontás és az átírás 2 pont, a másodfokú alak 1, a nullára rendezés 1, a két eset 1, az x egyenlő 3 1, az ellenőrzés 1 pont. Összesen 7. Itt nem kell megoldóképlet, elég a kiemelés!', show: pontok('kibontás, 2ˣ⁺¹ = 2 · 2ˣ: 2 + másodfokú 2ˣ-ben: 1 + nullára rendezés 1 + 2ˣ = 0 vagy 8: 1 + x = 3: 1 + ellenőrzés 1 = 7 pont') },
    ] }),
    // 5
    ...ket({ kicker: '4. feladat', title: 'Exponenciális egyenlőtlenség', steps: [
      KARTYA('A negyedik egy gyakorló feladat: 4 az x-ediken, mínusz 3-szor 2 az x plusz egyediken, plusz 8 kisebb, mint 0.', 4, 2, GY, null,
        `Oldja meg a valós számok halmazán az alábbi egyenlőtlenséget!\n${H(4, 'x')} − 3 · ${H(2, 'x + 1')} + 8 &lt; 0`),
      { say: 'Az eltolt kitevőt szétbontjuk: 3-szor 2 az x plusz egyediken az 6-szor 2 az x-ediken. u egyenlő 2 az x-ediken: u négyzet mínusz 6u plusz 8 kisebb 0-nál.', show: sor('blue', '1', `u = ${H(2, 'x')} &gt; 0:   ${N('u')} − 6u + 8 &lt; 0`) },
      { say: 'A gyökök 2 és 4. A parabola felfelé nyílik, tehát a két gyök között negatív: u 2 és 4 között van. Ez az intervallum eleve pozitív, nem kell semmit elvetni.', show: sor('green', '2', '(u − 2)(u − 4) &lt; 0   ⟶   2 &lt; u &lt; 4') },
      { say: 'Visszahelyettesítve: 2 az elsőn kisebb, mint 2 az x-ediken, kisebb, mint 2 a négyzeten. Az alap 2, a reláció marad: x 1 és 2 között.', show: sor('purple', '3', `${H(2, 1)} &lt; ${H(2, 'x')} &lt; ${H(2, 2)}   ⟶   1 &lt; x &lt; 2`) },
      { say: 'Ellenőrzés x egyenlő 1,5-del: 8 mínusz 6-szor 2 gyök 2 plusz 8, az kb. mínusz 0,97, negatív. A végpontokban pontosan 0, ezért azok nem tartoznak bele.', show: [valasz('<b>1 &lt; x &lt; 2</b>,   azaz   x ∈ ]1; 2['), ELL('x = 1,5 → 8 − 6 · 2,83 + 8 ≈ −0,97 &lt; 0 ✓;   x = 1 és x = 2: pontosan 0')] },
      { say: 'Tipikus hiba: valaki a 2 az x plusz egyedikent u-nak veszi, és u négyzet mínusz 3u plusz 8-at ír fel. Annak nincs is valós gyöke!', show: jegyzet(`3 · ${H(2, 'x + 1')} = 6u,   nem 3u!`) },
    ] }),
    // 6
    { kicker: '5. feladat', title: 'A kávé lehűlése', steps: [
      KARTYA('Az ötödik 2024 októberéből való, 4 pontért. A kávés képletet a 6.1-es emelt videóból ismerheted, ott a szoba hőmérsékletét kerestük. Most az időt: mikor hűl le a 75 fokos kávé 25,5 fokra?', 5, 2, '2024. október · emelt, I. rész, 2. b)', 4,
        `Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le:   T(t) = H + (T(0) − H) · ${H(2, 'ct')}.\nA képletben T(t) a folyadék hőmérséklete a vizsgálat kezdetétől számított t perc elteltével, H a szoba (állandónak tekinthető) hőmérséklete, T(0) a folyadék kezdeti hőmérséklete (T(0) &gt; H), c pedig a lehűlő folyadékot jellemző konstans.\nEgy csésze 75 °C-os kávét beviszünk egy 25 °C hőmérsékletű szobába. A kávéra jellemző c érték –0,209.\nb) A vizsgálat kezdetétől számítva mennyi idő múlva hűl le a kávé 25,5 °C hőmérsékletűre?`),
    ] },
    { kicker: '5. feladat', title: '5. megoldás és a fejtörő', steps: [
      { say: 'Behelyettesítünk: 25,5 egyenlő 25 plusz 50-szer 2 a mínusz 0,209 t-ediken.', show: sor('blue', '1', `25,5 = 25 + 50 · ${H(2, '−0,209t')}`) },
      { say: 'Kivonunk 25-öt, osztunk 50-nel: 2 a mínusz 0,209 t-ediken egyenlő 0,01.', show: sor('green', '2', `${H(2, '−0,209t')} = 0,01`) },
      { say: 'A kitevő a 2-es alapú logaritmus 0,01, ami kb. mínusz 6,644. Osztunk mínusz 0,209-cel: t kb. 31,8.', show: sor('purple', '3', `−0,209t = log<sub>2</sub> 0,01 ≈ −6,644   ⟶   t ≈ 31,8`) },
      { say: 'Tehát kb. 32 perc múlva hűl le 25,5 fokra. Pontozás: az egyenlet 1, a rendezés 1, a logaritmus 1, a válasz 1 pont.', show: [valasz('kb. <b>32 perc</b> múlva'), pontok('egyenlet 1 + 2<sup>−0,209t</sup> = 0,01: 1 + log₂ 0,01 ≈ −6,644: 1 + t ≈ 31,8 ≈ 32 perc: 1 = 4 pont')] },
      { say: 'És a videó eleji kérdés! Mikor hűl le pontosan 25 fokra? Akkor 2 a mínusz 0,209 t-ediken egyenlő 0 lenne. De a hatvány soha nem nulla!', show: sor('red', '❓', `25 = 25 + 50 · ${H(2, '−0,209t')}   ⟶   ${H(2, '−0,209t')} = 0   ⟶   nincs megoldás`) },
      { say: 'A modell szerint a kávé soha nem éri el pontosan a szoba hőmérsékletét, csak egyre jobban megközelíti. A valóságban persze egy-két óra múlva már nem tudod megkülönböztetni.', show: jegyzet('A modellben a kávé <b>soha</b> nem hűl le pontosan 25 °C-ra: ' + H(2, 'ct') + ' &gt; 0.') },
    ] },
    // 7
    ...ket({ kicker: '6. feladat', title: 'A stroncium-90', steps: [
      KARTYA('A hatodik 2026 májusából való, 5 pontért. A stroncium-90 felezési ideje kb. 29 év. Melyik évben kerülhetett 50 gramm a környezetbe, ha 2026-ban 33,3 gramm maradt belőle?', 6, 3, '2026. május · emelt, I. rész, 2. c)', 5,
        `A stroncium-90 felezési ideje körülbelül 29 év, tehát az m gramm tömegű stroncium-90 tömege (a radioaktív bomlás következtében) 29 év alatt ${T('m', '2')} grammra, t év alatt pedig   f(t) = m · ${H('0,5', 't/29')}   grammra csökken.\nc) Melyik évben kerülhetett 50 gramm stroncium-90 a környezetbe, ha 2026-ban 33,3 gramm maradt belőle?`),
      { say: 'Jelölje t a környezetbe kerülés óta 2026-ig eltelt évek számát. Ekkor 33,3 egyenlő 50-szer 0,5 a t per 29-ediken.', show: sor('blue', '1', `33,3 = 50 · ${H('0,5', 't/29')}   ⟶   ${H('0,5', 't/29')} = 0,666`) },
      { say: 'Logaritmussal: t per 29 egyenlő a 0,5-ös alapú logaritmus 0,666. Tehát t egyenlő 29-szer lg 0,666 per lg 0,5, az kb. 17.', show: sor('green', '2', `t = 29 · log<sub>0,5</sub> 0,666 = 29 · ${T('lg 0,666', 'lg 0,5')} ≈ 17`) },
      { say: 'Figyeld meg: a számláló és a nevező is negatív, a hányados pozitív. 2026 mínusz 17, az 2009.', show: [valasz('<b>2009</b>-ben kerülhetett a környezetbe'), ELL(`50 · ${H('0,5', '17/29')} ≈ 33,3 ✓`)] },
      { say: 'A pontozás: az egyenlet 1, a rendezés 1, a logaritmus 1, a t kb. 17 1, az évszám 1 pont.', show: pontok('egyenlet 1 + 0,666 = 0,5<sup>t/29</sup>: 1 + t/29 = log₀,₅ 0,666: 1 + t ≈ 17: 1 + 2009: 1 = 5 pont') },
    ] }),
    // 8
    { kicker: '7. feladat', title: 'Populáció a szigeten', steps: [
      KARTYA('A hetedik 2025 májusából való, 7 pontért. Egy populáció egyedszámát a P t egyenlő E per 1 plusz k-szor 2 a mínusz ct-ediken képlet írja le. Az eltartóképesség 1500, kezdetben 200, öt év múlva 350 egyed volt. Mennyi k és c?', 7, 3, '2025. május · emelt, I. rész, 2. b)', 7,
        `Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg:   P(t) = ${T('E', `1 + k · ${H(2, '−ct')}`)}.\nA képletben P(t) az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított t év elteltével, E, k és c pedig az adott faj populációjára jellemző pozitív állandók: E a sziget eltartóképessége (a becsült maximális egyedszám, amit a sziget el tud tartani), k a populáció kezdeti méretétől, c pedig a populáció növekedési sebességétől függő állandó.\nb) Egy rágcsálófaj esetén a sziget eltartóképessége 1500 egyed. Határozza meg az erre a populációra jellemző k és c állandók értékét, ha a vizsgálat kezdetekor 200, öt évvel később pedig 350 egyedből állt a populáció!`),
    ] },
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      OTLET('Két adat, két ismeretlen. A t egyenlő 0-nál a hatvány 1, így abból k jön ki. Utána a t egyenlő 5-ből c.', `P(0) = 200  ⟶  k          P(5) = 350  ⟶  c`),
      { say: 'P 0-ban 2 a nulladikon 1, tehát 1500 per 1 plusz k egyenlő 200. Ebből 1 plusz k egyenlő 7,5, k egyenlő 6,5.', show: sor('blue', '1', `P(0) = ${T('1500', '1 + k')} = 200   ⟶   1 + k = 7,5   ⟶   k = 6,5`) },
      { say: 'P 5-ben: 1500 per 1 plusz 6,5-ször 2 a mínusz 5c-ediken egyenlő 350.', show: sor('blue', '2', `P(5) = ${T('1500', `1 + 6,5 · ${H(2, '−5c')}`)} = 350`) },
      { say: 'Átrendezve: 1 plusz 6,5-ször 2 a mínusz 5c-ediken egyenlő 1500 per 350, vagyis 30 per 7. Ebből 2 a mínusz 5c-ediken kb. 0,5055.', show: sor('green', '3', `1 + 6,5 · ${H(2, '−5c')} = ${T('30', '7')}   ⟶   ${H(2, '−5c')} = ${T('30/7 − 1', '6,5')} = ${T('46', '91')} ≈ 0,5055`) },
      { say: 'A kitevő: mínusz 5c egyenlő a 2-es alapú logaritmus 0,5055, kb. mínusz 0,9842. Tehát c kb. 0,197.', show: sor('purple', '4', `−5c = log<sub>2</sub> 0,5055 ≈ −0,9842   ⟶   c ≈ 0,197`) },
      { say: 'Ellenőrzés: k egyenlő 6,5-tel és c egyenlő 0,197-tel P 5-ben kb. 350.', show: [valasz('k = <b>6,5</b>,   c ≈ <b>0,197</b>'), ELL('P(5) = 1500 / (1 + 6,5 · 2<sup>−0,985</sup>) ≈ 350 ✓')] },
      { say: 'A pontozás: P 0 felírása 1, k 1, P 5 felírása 1, az átrendezés 1, a 0,5055 1, a logaritmus 1, a c 1 pont. Összesen 7.', show: pontok('P(0) 1 + k = 6,5: 1 + P(5) 1 + 1 + 6,5 · 2<sup>−5c</sup> = 30/7: 1 + 2<sup>−5c</sup> ≈ 0,5055: 1 + −5c ≈ −0,9842: 1 + c ≈ 0,197: 1 = 7 pont') },
    ] },
    // 9
    { kicker: '8. feladat', title: 'Van benne 7-es?', steps: [
      KARTYA('Az utolsó 2025 májusából való, 7 pontért. Az n jegyű pozitív egészek közül egyet véletlenszerűen választva 0,99-nél nagyobb a valószínűsége, hogy van benne 7-es számjegy. Mennyi lehet n? A b) részét a 2.1-es emelt videóban már láttad.', 8, 3, '2025. május · emelt, II. rész, 9. c)', 7,
        'Az n jegyű pozitív egészek közül egyet véletlenszerűen kiválasztva 0,99-nél nagyobb annak a valószínűsége, hogy a kiválasztott szám tartalmaz 7-es számjegyet.\nc) Határozza meg n lehetséges értékeit!'),
      OTLET('Komplementer: számold meg, hány n jegyű számban nincs 7-es! Az első jegy 8-féle lehet, mert se 0, se 7 nem lehet; a többi 9-féle.', `P(nincs 7-es) = ${T(`8 · ${H(9, 'n − 1')}`, `9 · ${H(10, 'n − 1')}`)} = ${T('8', '9')} · ${H('0,9', 'n − 1')}`),
    ] },
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Komplementer módszerrel: annak a valószínűsége, hogy van 7-es, 1 mínusz nyolc kilenced szorozva 0,9 az n mínusz egyediken.', show: sor('blue', '1', `P(van 7-es) = 1 − ${T('8', '9')} · ${H('0,9', 'n − 1')}`) },
      { say: 'Ez legyen nagyobb 0,99-nél. Rendezve: 0,9 az n mínusz egyediken kisebb, mint 9 per 800.', show: sor('blue', '2', `1 − ${T('8', '9')} · ${H('0,9', 'n − 1')} &gt; 0,99   ⟶   ${H('0,9', 'n − 1')} &lt; ${T('9', '800')}`) },
      { say: 'Az alap 0,9, kisebb 1-nél! A 0,9-es alapú logaritmusfüggvény szigorúan csökkenő, ezért a reláció megfordul: n mínusz 1 nagyobb, mint a 0,9-es alapú logaritmus 9 per 800.', show: sor('red', '3', `0 &lt; 0,9 &lt; 1:   n − 1 <b>&gt;</b> log<sub>0,9</sub> ${T('9', '800')}`) },
      { say: 'Kiszámolva n nagyobb, mint kb. 43,59. Mivel n természetes szám, n legalább 44.', show: [sor('purple', '4', `n &gt; 1 + log<sub>0,9</sub> ${T('9', '800')} ≈ 43,59`), valasz('<b>n ≥ 44</b>')] },
      { say: 'Ellenőrzés: n egyenlő 43-nál a valószínűség kb. 0,9894, ez még kevés. n egyenlő 44-nél kb. 0,9904, ez már elég.', show: ELL('n = 43: ≈ 0,9894 &lt; 0,99;   n = 44: ≈ 0,9904 &gt; 0,99 ✓') },
      { say: 'A pontozás: a komplementer 1, a nincs 7-es valószínűsége 1, az egyenlőtlenség 1, a rendezés 1, a monotonitás és a fordulás 1, a 43,59 1, és az n legalább 44 1 pont. Ha logaritmussal osztasz, vigyázz: az lg 0,9 negatív, a reláció ott is fordul!', show: pontok('komplementer 1 + (8/9) · 0,9ⁿ⁻¹: 1 + egyenlőtlenség 1 + 0,9ⁿ⁻¹ &lt; 9/800: 1 + csökkenő, fordul: 1 + 43,59: 1 + n ≥ 44: 1 = 7 pont') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Ha bevezetsz egy új ismeretlent, rögtön írd mellé: u pozitív. A nem pozitív gyököt indoklással vesd el.', show: sor('blue', '1', 'u = aˣ &gt; 0 – a negatív vagy nulla u-t indoklással vesd el') },
      { say: 'Az eltolt kitevőt mindig bontsd szét, mielőtt helyettesítesz.', show: sor('green', '2', `${H(2, 'x + 1')} = 2u,   ${H(9, 'x + 1')} = 9${N('u')}`) },
      { say: 'Képletes feladatnál előbb rendezd a hatványt egyedül egy oldalra, csak utána logaritmálj.', show: sor('purple', '3', 'előbb: hatvány = szám,   utána: logaritmus') },
      { say: 'Egyenlőtlenségnél figyelj az alapra és a negatív logaritmussal való osztásra.', show: sor('red', '4', 'alap &lt; 1, vagy osztás lg 0,9-del: a reláció megfordul') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: mely valós p értékekre van a 4 az x-ediken mínusz 2 az x plusz 3-adikon plusz p egyenlő 0 egyenletnek két különböző valós megoldása?',
        show: telj({ t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Mely valós p paraméterek esetén van az alábbi egyenletnek két különböző valós megoldása?\n${H(4, 'x')} − ${H(2, 'x + 3')} + p = 0` }) },
      { say: 'Segítség: a 2 az x plusz 3-adikon az 8u. Két különböző pozitív u-gyök kell: diszkrimináns, összeg, szorzat.', show: jegyzet(`u = ${H(2, 'x')} &gt; 0:   ${N('u')} − 8u + p = 0   –   D &gt; 0,  u₁ + u₂ &gt; 0,  u₁u₂ &gt; 0`) },
      { say: 'Az eredményt ellenőrizd az emelt tananyag paraméteres diája alapján! Ezzel az exponenciális egyenletek emelt szinten is a zsebedben vannak. Szia!', show: eredmeny('Megvannak az exponenciális egyenletek emelt szinten is! 💪') },
    ] },
  ],
};
