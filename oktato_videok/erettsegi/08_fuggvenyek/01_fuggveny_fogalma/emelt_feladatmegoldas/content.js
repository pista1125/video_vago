// Érettségi · 8. Függvények · 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2026. okt. 9. a), 2023. okt. 7. a), 2021. máj. 4. a), 2022. okt. 4. a), 2020. okt. 1. b),
// 2024. okt. 8. b) (összesen 15 pont; a pontozás a javítási-értékelési útmutatókból), három saját, emelt szintű gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2026. okt. 9. d) – 6.3 E FM; 2020. okt. 1. c) – 5.2 E FM; 2024. okt. 8. a) – 3.4 E FM.
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const K3 = (x) => `${x}<sup>3</sup>`;
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 280, axisY: 215, padL: 230, koz: 62, big, ...o });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

module.exports = {
  id: 'erettsegi_8_1_emelt_fuggveny_fogalma_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'A függvény fogalma – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban az emelt szintű függvényfogalommal ismerkedtél. Most hat igazi emelt érettségi feladatrészen gyakorolunk, ez 15 pont, és jön három nehezebb gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mi a legbővebb értelmezési tartománya a gyök alatt x mínusz 2, plusz gyök alatt 2 mínusz x függvénynek? És mi az értékkészlete?',
      show: [{ t: 'iras', text: 'f(x) = √(x − 2) + √(2 − x)', at: 0.25 }, { t: 'iras', text: 'D = ?   R = ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a hetedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz helyettesítési érték szöveges modellekben, pont illeszkedése a grafikonra, összetett értelmezési tartomány, paraméter és értékkészlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szöveges modellek', szo: 'szöveges' }, { html: 'Pont a grafikonon', szo: 'illeszkedése' },
        { html: 'Összetett értelmezési tartomány', szo: 'összetett' }, { html: 'Paraméter, értékkészlet', szo: 'értékkészlet' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.1', title: 'A függvény fogalma – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Síugrósánc', steps: [
      KARTYA('Az első feladat 2026 októberéből, 2 pontért. A síugrósánc pályáját egy harmadfokú függvény írja le, egy egység 10 méter. Milyen magasan van a sánc legfelső pontja?', 1, 1,
        '2026. október · emelt, II. rész, 9. a)', 2,
        `A síugrósánc oldalnézetét elhelyeztük egy derékszögű koordináta-rendszerben, ahol egy egység a valóságban 10 méternek felel meg. Ebben a koordináta-rendszerben az x tengely a talaj szintje, a sánc legfelső pontja pedig az y tengelyre illeszkedik. Az f függvény grafikonja a síelők pályáját szemlélteti a sáncon.\nf: [0; 6] → ℝ,   f(x) = 0,01${K3('x')} − 0,8x + 3,5\na) A talajtól számítva hány méter magasan van a sánc legfelső pontja, ahonnan a síelők indulnak?`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az ötlet: a legfelső pont az y tengelyen van, vagyis ott, ahol x egyenlő 0. Tehát az f 0 kell.', show: kiemelt('amber', 'Ötlet', 'az y tengelyen x = 0   ⟶   f(0) kell') },
      { say: 'Az x helyére 0-t írok: 0,01-szer 0 a köbön, mínusz 0,8-szer 0, plusz 3,5. Az első két tag nulla, marad 3,5.', show: [lev('f(0)', `0,01 · ${K3('0')} − 0,8 · 0 + 3,5`), lev('', '3,5')] },
      { say: 'Egy egység 10 méter, tehát 3,5 egység 35 méter.', show: sor('green', '•', '3,5 egység · 10 m = 35 m') },
      { say: 'A sánc teteje 35 méter magasan van.', show: valasz('A sánc teteje <b>35 m</b> magasan van.') },
      { say: 'A pontozás: 1 pont az f 0 egyenlő 3,5, és 1 pont a 35 méter. Ennek a feladatnak a d) részét a 6.3-as emelt videóban oldottuk meg.', show: pontok('f(0) = 3,5: 1;   3,5 · 10 = 35 m: 1 pont') },
      { say: 'A tipikus hiba: 3,5 métert válaszolnak. Mindig nézd meg, mekkora egy egység!', show: jegyzet('1 egység = 10 m: a 3,5 nem méter!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Fenyőfa', steps: [
      KARTYA('A második 2023 októberéből, 2 pontért. Egy fenyőfa várható magasságát egy képlet adja meg. Hány méter magas volt a fa a megfigyelés kezdetekor?', 2, 1,
        '2023. október · emelt, II. rész, 7. a)', 2,
        `Egy bizonyos fenyőfa (méterben mért) várható magasságának becslésére az alábbi képletet használják:\nh(t) = ${tort('30', '1 + 59 · 0,905<sup>t</sup>')},   ahol t a megfigyelés kezdetétől eltelt idő években számítva.\na) Hány méter magas volt a fa a megfigyelés kezdetekor?`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A megfigyelés kezdetén t egyenlő 0. Bármely nem nulla szám nulladik hatványa 1, tehát a nevező 1 plusz 59-szer 1.', show: [lev('h(0)', tort('30', '1 + 59 · 0,905<sup>0</sup>'), '0,905<sup>0</sup> = 1'), lev('', tort('30', '1 + 59'), 'összevonás')] },
      { say: 'A nevező 60. 30 per 60 az 0,5.', show: [lev('', tort('30', '60')), lev('', '0,5')] },
      { say: 'A fa a megfigyelés kezdetén fél méter magas volt.', show: valasz('A fa kezdetben <b>0,5 m</b> magas volt.') },
      { say: 'A pontozás: 1 pont a behelyettesítés, 1 pont az eredmény.', show: pontok('h(0) = 30 / (1 + 59 · 0,905⁰): 1;   0,5 m: 1 pont') },
      { say: 'A tipikus hiba: a 0,905 a nulladikon nullának veszik, és 30 méter jön ki. A nulladik hatvány 1!', show: jegyzet('0,905<sup>0</sup> = 1, nem 0!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Rajta van a görbén?', steps: [
      KARTYA('A harmadik 2021 májusából, 2 pontért. Adott egy görbe az egyenletével. Igazold, hogy az origó és az 5; 0 pont is rajta van!', 3, 1,
        '2021. május · emelt, I. rész, 4. a)', 2,
        `Adott az  y = 0,25x${N('(x − 5)')}  (0 ≤ x ≤ 5) egyenletű görbe.\na) Igazolja, hogy az origó és az (5; 0) pont is rajta van a görbén!`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az ötlet: egy pont akkor van rajta a görbén, ha a koordinátái igazzá teszik az egyenletet. Mindkét pont első koordinátája a 0 és 5 között van, ez rendben.', show: kiemelt('amber', 'Ötlet', 'P(x₀; y₀) rajta van  ⟺  x₀ benne van az értelmezési tartományban  és  y₀ = f(x₀)') },
      { say: 'Az origónál x és y is 0. A jobb oldal: 0,25-ször 0-szor valami, az 0. Igaz.', show: sor('blue', '1', `O(0; 0):   0,25 · 0 · ${N('(0 − 5)')} = 0 ✓`) },
      { say: 'Az 5; 0 pontnál: 0,25-ször 5-ször 0 a négyzeten, az is 0. Igaz.', show: sor('purple', '2', `(5; 0):   0,25 · 5 · ${N('(5 − 5)')} = 0 ✓`) },
      { say: 'Mindkét pont koordinátái kielégítik az egyenletet, tehát mindkettő rajta van a görbén.', show: valasz('Mindkét pont <b>rajta van</b> a görbén.') },
      { say: 'A pontozás: 1 pont az origóra, 1 pont az 5; 0 pontra. Az igazolásnál a behelyettesítést le kell írni, a puszta állítás nem ér pontot.', show: pontok('origó: 1;   (5; 0): 1 pont – a behelyettesítést le kell írni!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Két görbe, két közös pont', steps: [
      KARTYA('A negyedik 2022 októberéből, 3 pontért. f x egyenlő szinusz x, g x egyenlő 2x per pí a négyzeten. Igazold, hogy mindkét grafikon átmegy az origón és a pí per 2; 1 ponton!', 4, 2,
        '2022. október · emelt, I. rész, 4. a)', 3,
        `Adott az  f(x) = sin x  és a  g(x) = ${N(`(${tort('2x', 'π')})`)}  függvény (x ∈ ℝ).\na) Igazolja, hogy mindkét függvény grafikonja áthalad az origón és a (π/2; 1) ponton!`),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Négy behelyettesítés kell: mindkét függvénybe a 0 és a pí per 2.', show: kiemelt('amber', 'Ötlet', '2 függvény × 2 pont = 4 behelyettesítés') },
      { say: 'Szinusz 0 az 0, szinusz pí per 2 az 1. Az f grafikonja átmegy mindkét ponton.', show: sor('blue', 'f', 'f(0) = sin 0 = 0 ✓        f(π/2) = sin(π/2) = 1 ✓') },
      { say: 'g 0: 0 per pí a négyzeten, az 0. g pí per 2: 2-szer pí per 2 az pí, per pí az 1, a négyzete 1.', show: sor('purple', 'g', `g(0) = ${N(`(${tort('0', 'π')})`)} = 0 ✓        g(π/2) = ${N(`(${tort('π', 'π')})`)} = 1 ✓`) },
      { say: 'Mind a négy érték stimmel: mindkét grafikon átmegy mindkét ponton.', show: valasz('Mindkét grafikon áthalad az <b>origón</b> és a <b>(π/2; 1)</b> ponton.') },
      { say: 'A pontozás: 3 pont; egy hiba esetén 2, két hiba esetén 1 pont jár. A b) részben a két görbe közötti területet integrállal számoljuk, azt az analízis témakörében nézzük meg.', show: pontok('3 pont;  egy hiba esetén 2,  két hiba esetén 1 pont') },
      { say: 'Vigyázz: a szinuszt itt radiánban kell számolni! Fokban a pí per 2 nem értelmes.', show: jegyzet('Trigonometrikus függvénynél radián: sin(π/2) = 1.') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Két függvény különbsége', steps: [
      KARTYA('Az ötödik 2020 októberéből, 3 pontért. f x egyenlő 900 mínusz 0,25-ször x mínusz 60 a négyzeten, g x egyenlő 6,4x. Mennyi az f 20 mínusz g 20?', 5, 2,
        '2020. október · emelt szint, I. rész, 1. b)', 3,
        `Adott két függvény:\nf: ]0; 130[ → ℝ;  f(x) = 900 − 0,25${N('(x − 60)')},   illetve   g: ]0; 130[ → ℝ;  g(x) = 6,4x.\nb) Számítsa ki az f(20) − g(20) különbség értékét!`),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Először nézzük meg: a 20 benne van a 0-tól 130-ig tartó nyílt intervallumban, tehát mindkét függvény értelmezett ott.', show: sor('indigo', 'D', '20 ∈ ]0; 130[   ✓') },
      { say: 'f 20: az x helyére 20-at írok. 20 mínusz 60 az mínusz 40, a négyzete 1600.', show: [lev('f(20)', `900 − 0,25 · ${N('(20 − 60)')}`, 'zárójel'), lev('', `900 − 0,25 · ${N('(−40)')}`, 'négyzetre emelés'), lev('', '900 − 0,25 · 1600', 'szorzás')] },
      { say: 'Az 1600 negyede 400. 900 mínusz 400 az 500.', show: lev('', '900 − 400 = 500') },
      { say: 'g 20: 6,4-szer 20, az 128.', show: lev('g(20)', '6,4 · 20 = 128', null, { uj: true }) },
      { say: 'A különbség 500 mínusz 128, vagyis 372.', show: [lev('f(20) − g(20)', '500 − 128', null, { uj: true }), valasz('f(20) − g(20) = <b>372</b>')] },
      { say: 'A pontozás: 1-1 pont a két függvényérték, és 1 pont a különbség. A c) részt, a különbségfüggvény szélsőértékét, az 5.2-es emelt videóban oldottuk meg.', show: pontok('f(20) = 500: 1;   g(20) = 128: 1;   372: 1 pont') },
      { say: 'A tipikus hiba: a mínusz 40 négyzetét mínusz 1600-nak veszik. Zárójel, és a négyzet pozitív!', show: jegyzet(`${N('(−40)')} = 1600: a négyzet sosem negatív!`) },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Zabhegyezés', steps: [
      KARTYA('A hatodik 2024 októberéből, 3 pontért. Ha a gépbe k kilogramm zabot teszünk, k négyzet per 40, plusz 90 perc alatt végez. Jancsi az 1000 kilót 8 egyenlő részre osztja. Hány óra alatt végez?', 6, 2,
        '2024. október · emelt, II. rész, 8. b)', 3,
        `Jancsi nyári diákmunkaként zabhegyezést vállalt Kukutyinban. Tudja, hogy ha a zabhegyező gépbe k kg zabot helyez, akkor a gép  ${tort(N('k'), '40')} + 90  perc alatt végez a zabhegyezéssel. Jancsinak összesen 1000 kg zabot kell kihegyeznie a gép segítségével. Elhatározza, hogy a zabot egyenlő részekre osztva fogja kihegyezni.\nb) Hány óra alatt végez Jancsi a zabhegyezéssel, ha 8 egyenlő részre osztja az 1000 kg zabot?`),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A hozzárendelés: k kilogrammhoz k négyzet per 40 plusz 90 percet rendel. Egy rész 1000 per 8, vagyis 125 kilogramm.', show: sor('blue', '•', `t(k) = ${tort(N('k'), '40')} + 90 (perc);      egy rész: 1000 : 8 = 125 kg`) },
      { say: 'Egy rész ideje: a k helyére 125-öt írok. 125 a négyzeten 15 625, ezt osztom 40-nel, az 390,625. Plusz 90, az 480,625 perc.', show: [lev('t(125)', `${tort(N('125'), '40')} + 90`, `${N('125')} = 15 625`), lev('', '390,625 + 90', 'összeadás'), lev('', '480,625 perc')] },
      { say: 'Nyolc rész: 8-szor 480,625, az 3845 perc. Ezt osztom 60-nal: körülbelül 64 óra.', show: [lev('8 · t(125)', '8 · 480,625 = 3845 perc', ': 60', { uj: true }), rel('', '≈', '64,08 óra')] },
      { say: 'Jancsi körülbelül 64 óra alatt végez.', show: valasz('kb. <b>64 óra</b> alatt végez') },
      { say: 'A pontozás: 1 pont a 125 kilogramm, 1 pont a 3845 perc, 1 pont a 64 óra. Az a) részt a 3.4-es emelt videóban oldottuk meg, a c) rész szélsőértéke az analízisé.', show: pontok('125 kg: 1;   8 · (125²/40 + 90) = 3845 perc: 1;   ≈ 64 óra: 1 pont') },
      { say: 'A tipikus hiba: az 1000 kilót egyszerre helyettesítik be, vagy a 90 percet csak egyszer adják hozzá. Minden résznél újra ott a 90 perc!', show: jegyzet('A +90 perc minden adagnál újra jön: 8-szor!') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Változó alap, másodfokú argumentum', steps: [
      KARTYA('A hetedik egy gyakorló feladat. Add meg az x alapú logaritmus 6 mínusz x mínusz x négyzet függvény legbővebb értelmezési tartományát!', 7, 3, GY, null,
        `Határozd meg az alábbi függvény legbővebb értelmezési tartományát!\nf(x) = log<sub>x</sub>(6 − x − ${N('x')})`),
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Három kikötés: az alap pozitív, az alap nem 1, és az argumentum pozitív.', show: sor('indigo', '💡', 'alap &gt; 0,   alap ≠ 1,   argumentum &gt; 0') },
      { say: 'Az alap: x pozitív, és x nem 1.', show: KIK('x &gt; 0,   x ≠ 1', '•') },
      { say: 'Az argumentum: 6 mínusz x mínusz x négyzet pozitív. Szorzok mínusz 1-gyel, ezért a jel megfordul: x négyzet plusz x mínusz 6 negatív.', show: [rel(`6 − x − ${N('x')}`, '&gt;', '0', '· (−1),  a jel megfordul'), rel(`${N('x')} + x − 6`, '&lt;', '0', 'zérushelyek?')] },
      { say: 'Ehhez a zérushelyek kellenek. x négyzet plusz x mínusz 6 egyenlő nulla. Megoldóképlet: mínusz 1 plusz-mínusz gyök alatt 1 plusz 24, per 2. A gyök alatt 25, a gyöke 5.', show: [lev(`${N('x')} + x − 6`, '0', null, { uj: true }), lev('x<sub>1,2</sub>', tort('−1 ± √(1 + 24)', '2')), lev('x<sub>1,2</sub>', tort('−1 ± 5', '2'))] },
      { say: 'A gyökök 2 és mínusz 3. A parabola felfelé nyílik, tehát a gyökök között negatív: x mínusz 3 és 2 között van.', show: [lev(XI(1), '2'), lev(XI(2), '−3'), sor('purple', '∪', 'felfelé nyíló parabola, a gyökök között negatív:   −3 &lt; x &lt; 2')] },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: a közös rész', steps: [
      { say: 'Jöjjön a közös számegyenes! Az alap miatt x pozitív, és x nem 1.', show: [sor('indigo', '•', 'x &gt; 0,      x ≠ 1,      −3 &lt; x &lt; 2'), VONAL('m', -4, 3, [-3, 0, 1, 2]), { t: 'do', id: 'm', szakasz: [{ a: 0, b: null, za: false, tone: 'blue', szint: 2, nev: 'alap' }], delay: 1.5 }] },
      { say: 'Az argumentum miatt x mínusz 3 és 2 között van.', show: { t: 'do', id: 'm', szakasz: [{ a: -3, b: 2, za: false, zb: false, tone: 'purple', szint: 1, nev: 'arg.' }] } },
      { say: 'A közös rész: 0-tól 2-ig, és az 1-et ki kell venni.', show: [{ t: 'do', id: 'm', seged: [0, 1, 2], szakasz: [{ a: 0, b: 1, za: false, zb: false, tone: 'green', szint: 0 }, { a: 1, b: 2, za: false, zb: false, tone: 'green', szint: 0 }] },
        valasz(`${D} = ]0; 1[ ∪ ]1; 2[`)] },
      { say: 'Ellenőrzés: x egyenlő 0,5-nél az alap 0,5, az argumentum 5,25: értelmes. x egyenlő 1-nél az alap 1 lenne: nincs értelme.', show: ELL('x = 0,5: log<sub>0,5</sub> 5,25 ✓      x = 1: log<sub>1</sub> 4 ✗') },
      { say: 'A tipikus hiba: kimarad az x nem 1, vagy a negatív alapot is megengedik. Az alapra két feltétel van!', show: jegyzet('Változó alap: pozitív ÉS nem 1 – két külön kikötés!') },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Gyök alatt x mínusz 2, plusz gyök alatt 2 mínusz x. Mi az értelmezési tartománya?', show: sor('blue', '❓', 'f(x) = √(x − 2) + √(2 − x)') },
      { say: 'Az első gyök miatt x mínusz 2 legalább 0. Hozzáadok 2-t: x legalább 2.', show: [rel('x − 2', '≥', '0', '+ 2'), rel('x', '≥', '2')] },
      { say: 'A második gyök miatt 2 mínusz x legalább 0. Hozzáadok x-et: 2 legalább x, vagyis x legfeljebb 2. Mindkettő egyszerre csak egyetlen számra teljesül: a 2-re.', show: [rel('2 − x', '≥', '0', '+ x', { uj: true }), rel('2', '≥', 'x', 'közös rész:  x = 2')] },
      { say: 'Az értelmezési tartomány egyetlen szám, a 2. Az értékkészlet is egyetlen szám: f 2 egyenlő gyök 0 plusz gyök 0, vagyis 0.', show: valasz(`${D} = {2},      ${R} = {0}`) },
      { say: 'Ez is függvény: egy elemhez egy értéket rendel. Az értelmezési tartomány akár egyetlen pontból is állhat, a grafikonja pedig egyetlen pont.', show: jegyzet('Az értelmezési tartomány lehet egyetlen szám is: a grafikon egyetlen pont, a (2; 0).') },
    ] },
    // 18
    { kicker: '8. feladat', title: 'Paraméter: logaritmus minden valós számra', steps: [
      KARTYA('A nyolcadik egy gyakorló feladat. Mely a valós számokra értelmezett az lg ax négyzet plusz 4x plusz a függvény minden valós x-re?', 8, 3, GY, null,
        `Mely a valós paraméterek esetén értelmezett az alábbi függvény minden valós számra?\nf(x) = lg(a${N('x')} + 4x + a)`),
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'A logaritmus miatt a zárójelben minden x-re pozitív szám kell. Először nézzük az a egyenlő 0 esetet: akkor lg 4x marad, ez negatív x-re nem értelmes. Az a egyenlő 0 nem jó.', show: sor('red', '1', 'a = 0:  lg(4x)  ⟶  x ≤ 0-ra nem értelmes   ✗') },
      { say: 'Ha a nem 0, a kifejezés másodfokú. Akkor mindenhol pozitív, ha a parabola felfelé nyílik, és nincs zérushelye.', show: sor('purple', '2', `a${N('x')} + 4x + a &gt; 0  minden x-re   ⟺   a &gt; 0   és   D &lt; 0`) },
      { say: 'A diszkrimináns: 4 a négyzeten mínusz 4-szer a-szor a, vagyis 16 mínusz 4a négyzet. Ez legyen negatív!', show: [lev('D', `${N('4')} − 4 · a · a`), lev('', `16 − 4${N('a')}`), rel(`16 − 4${N('a')}`, '&lt;', '0', `+ 4${N('a')}`, { uj: true })] },
      { say: 'Hozzáadok 4a négyzetet, és osztok 4-gyel: 4 kisebb, mint a négyzet. Tehát a nagyobb 2-nél, vagy a kisebb mínusz 2-nél.', show: [rel('16', '&lt;', `4${N('a')}`, ': 4'), rel('4', '&lt;', N('a'), 'a &gt; 2   vagy   a &lt; −2')] },
      { say: 'Az a pozitív feltétellel együtt: a nagyobb 2-nél.', show: valasz('a &gt; 2') },
      { say: 'Ellenőrzés: a egyenlő 3-nál 3x négyzet plusz 4x plusz 3, a diszkriminánsa 16 mínusz 36, negatív: mindig pozitív. a egyenlő 2-nél 2-szer x plusz 1 a négyzeten, ami x egyenlő mínusz 1-nél nulla: nem jó.', show: ELL(`a = 3: D = −20 &lt; 0 ✓      a = 2: 2${N('(x + 1)')} = 0, ha x = −1 ✗`) },
      { say: 'A tipikus hiba: kimarad az a pozitív feltétel, és az a kisebb mínusz 2 is bekerül. Akkor a parabola lefelé nyílik, és sehol sem pozitív!', show: jegyzet('a &lt; −2: lefelé nyíló parabola, D &lt; 0 ⟶ mindenhol negatív!') },
    ] },
    // 20
    { kicker: '9. feladat', title: 'Értékkészlet algebrai úton', steps: [
      KARTYA('A kilencedik egy gyakorló feladat. Határozd meg a 4x per x négyzet plusz 1 függvény értékkészletét!', 9, 3, GY, null,
        `Határozd meg az alábbi, a valós számok halmazán értelmezett függvény értékkészletét!\nf(x) = ${tort('4x', `${N('x')} + 1`)}`),
    ] },
    // 21
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'Az ötlet: az y akkor van az értékkészletben, ha az f x egyenlő y egyenletnek van megoldása. 4x per x négyzet plusz 1 egyenlő y. Szorzunk a nevezővel, az sosem nulla.', show: [kiemelt('amber', 'Ötlet', 'y ∈ R<sub>f</sub>  ⟺  f(x) = y megoldható'), lev(tort('4x', `${N('x')} + 1`), 'y', `· (${N('x')} + 1)`), lev('4x', `y(${N('x')} + 1)`, 'zárójelbontás,  − 4x')] },
      { say: 'Felbontom a zárójelet, és kivonok 4x-et: nulla egyenlő yx négyzet mínusz 4x plusz y. Ez x-ben egy másodfokú egyenlet, ha y nem nulla.', show: lev('0', `y${N('x')} − 4x + y`) },
      { say: 'Először az y egyenlő 0 eset: nulla egyenlő mínusz 4x marad. Osztok mínusz 4-gyel: x egyenlő 0. Van megoldás, a 0 benne van az értékkészletben.', show: [lev('0', '−4x', ': (−4)          (y = 0 eset)', { uj: true, tone: 'purple' }), lev('0', 'x', '0 ∈ R<sub>f</sub>', { tone: 'purple' })] },
    ] },
    // 22
    { kicker: '9. feladat', title: '9. megoldás: a diszkrimináns', steps: [
      { say: 'Ha y nem 0, ez egy másodfokú egyenlet: yx négyzet mínusz 4x plusz y egyenlő nulla. Akkor van megoldása, ha a diszkrimináns legalább 0. A diszkrimináns mínusz 4 a négyzeten, mínusz 4-szer y-szor y, vagyis 16 mínusz 4y négyzet.', show: [lev(`y${N('x')} − 4x + y`, '0', 'y ≠ 0 eset'), lev('D', `${N('(−4)')} − 4 · y · y`), lev('', `16 − 4${N('y')}`)] },
      { say: 'Ez legyen legalább 0! Hozzáadok 4y négyzetet: 16 legalább 4y négyzet. Osztok 4-gyel: 4 legalább y négyzet. Tehát y mínusz 2 és 2 között van, a végpontokkal együtt.', show: [rel(`16 − 4${N('y')}`, '≥', '0', `+ 4${N('y')}`, { uj: true }), rel('16', '≥', `4${N('y')}`, ': 4'), rel('4', '≥', N('y'), '−2 ≤ y ≤ 2')] },
      { say: 'Az értékkészlet mínusz 2-től 2-ig.', show: valasz(`${R} = [−2; 2]`) },
      { say: 'Ellenőrzés: f 1 egyenlő 4 per 2, az 2, és f mínusz 1 egyenlő mínusz 2. A két határt tényleg felveszi.', show: ELL(`f(1) = ${tort('4', '2')} = 2 ✓      f(−1) = ${tort('−4', '2')} = −2 ✓`) },
      { say: 'A tipikus hiba: az y egyenlő 0 esetet elfelejtik. Ha a főegyüttható paraméter, a nullát mindig külön kell megnézni!', show: jegyzet('Ha a főegyüttható y-tól függ, az y = 0 külön eset!') },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Szöveges modellnél figyelj a mértékegységre és a változó jelentésére: egy egység 10 méter, t egyenlő 0 a kezdet.', show: sor('blue', '1', 'modell: mértékegység, a változó jelentése (t = 0 a kezdet)') },
      { say: 'Pont illeszkedését behelyettesítéssel igazold, és írd le a számolást.', show: sor('purple', '2', 'illeszkedés: behelyettesítés, leírva') },
      { say: 'Összetett értelmezési tartománynál minden kikötés kell: változó alapnál a pozitív és a nem 1 is.', show: sor('green', '3', 'változó alap: &gt; 0 és ≠ 1;   argumentum &gt; 0') },
      { say: 'Paraméternél és értékkészletnél a főegyüttható nulla esetét külön nézd meg.', show: sor('amber', '4', 'paraméteres másodfokú: a = 0 külön eset') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hat emelt érettségi feladatrész, 15 pont, és három nehéz gyakorló feladat! Jöjjön a házi kihívás: egyenlő-e az lg x mínusz 1 szorozva x mínusz 3 függvény és az lg x mínusz 1 plusz lg x mínusz 3 függvény?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egyenlő-e a két függvény a legbővebb értelmezési tartományán?\nf(x) = lg[(x − 1)(x − 3)]          g(x) = lg(x − 1) + lg(x − 3)\nVálaszodat indokold!' } },
      { say: 'Segítség: hasonlítsd össze a két értelmezési tartományt! Egy szorzat akkor is pozitív lehet, ha mindkét tényezője negatív.', show: jegyzet('Tipp: (x − 1)(x − 3) &gt; 0 két esetben is teljesül, az lg(x − 1) + lg(x − 3) csak egyben.') },
      { say: 'Ezzel az emelt szintű függvényfogalom is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű függvényfogalom! 💪') },
    ] },
  ],
};
