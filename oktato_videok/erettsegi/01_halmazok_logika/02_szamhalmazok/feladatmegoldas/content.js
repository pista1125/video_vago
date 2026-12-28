// Érettségi · 1. Halmazok és logika · 1.2 Számhalmazok, intervallumok · FELADATMEGOLDÁS (középszint)
// A feladattérkép szerint 2020 óta nem volt önálló középszintű feladat ebből az altémából, ezért ez a videó
// saját, érettségi szintű GYAKORLÓ feladatokból áll. Az 1. és 2. feladat korábban a tananyagvideó végén volt („Most te jössz!”).
// Párja: ../tananyag. Hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');

const VONAL = (id, from, to, big) => ({ t: 'szamegyenes', id, from, to, h: 310, axisY: 220, padL: 230, koz: 80, big });
const GY = 'Gyakorló feladat';
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });

module.exports = {
  id: 'erettsegi_1_2_szamhalmazok_feladatmegoldas',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Számhalmazok, intervallumok – gyakorló feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a számhalmazokat és az intervallumokat. Most feladatokon gyakorlunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy fejtörő a kezdéshez: gyök 2-ször gyök 18. Racionális vagy irracionális? Tippelj, a videóban kiderül!',
      show: [{ t: 'iras', text: '√2 · √18 = ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Hét gyakorló feladat vár rád. Ilyen önálló feladat ritkán van az érettségin, de az egyenlőtlenségeknél és a függvényeknél ezek a lépések rengeteg pontot érnek. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.6 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.75 }] },
    { say: 'Lesznek műveletek intervallumokkal, számhalmazok, egyenlőtlenségek intervallummal felírva, és az értelmezési tartomány.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Műveletek intervallumokkal', szo: 'műveletek' },
        { html: 'Számhalmazok', szo: 'számhalmazok' },
        { html: 'Egyenlőtlenség ⟶ intervallum', szo: 'egyenlőtlenségek' },
        { html: 'Értelmezési tartomány', szo: 'értelmezési' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.2', title: 'Számhalmazok, intervallumok – gyakorló feladatok', steps: [] },
    // 2
    { kicker: 'Intervallumok', title: '1. feladat: Metszet, unió, különbség', steps: [
      { say: 'Az első feladat: A a mínusz 1-től 4-ig tartó, balról nyílt, jobbról zárt intervallum. B a 2-től 7-ig tartó, balról zárt, jobbról nyílt intervallum. Add meg a metszetüket, az uniójukat és az A mínusz B halmazt!',
        show: feladat(1, 1, GY, null, 'A = ]−1; 4]      B = [2; 7[\nAdd meg:   A ∩ B,   A ∪ B,   A \\ B') },
      { ...SZUNET('Rajzolj számegyenest! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Rajzoljuk fel! Felül az A, alatta a B.',
        show: [VONAL('g', -3, 9, [-1, 2, 4, 7]),
          { t: 'do', id: 'g', szakasz: [{ a: -1, b: 4, za: false, zb: true, tone: 'blue', szint: 2, nev: 'A' }, { a: 2, b: 7, za: true, zb: false, tone: 'green', szint: 1, nev: 'B' }], delay: 2 }] },
      { say: 'Metszet: 2-től 4-ig. A 2 és a 4 is benne van mindkettőben, tehát zárt. Unió: mínusz 1-től 7-ig, mindkét végén nyílt.',
        show: sor('purple', '✓', 'A ∩ B = <b>[2; 4]</b>      A ∪ B = <b>]−1; 7[</b>') },
      { say: 'A mínusz B: mínusz 1-től 2-ig. A 2 benne van B-ben, tehát kiesik. Nyílt a vége!',
        show: sor('red', '✓', 'A \\ B = <b>]−1; 2[</b>      mert 2 ∈ B') },
      { say: 'A tipikus hiba: a különbségnél a 2-t is benne hagyni. Mindig kérdezd meg a végpontnál: benne van a kivonandóban?', show: jegyzet('Különbségnél a végpont: ha benne van B-ben, <b>kiesik</b>.') },
    ] },
    // 3
    { kicker: 'Intervallumok', title: '2. feladat: Egészek és részhalmazok', steps: [
      { say: 'Két rövid kérdés! Az első: az előbbi metszetben, a 2-től 4-ig tartó zárt intervallumban hány egész szám van? A második: egy halmaznak 32 részhalmaza van. Hány eleme van a halmaznak?',
        show: feladat(2, 1, GY, null, 'a)  Hány egész szám van a [2; 4] intervallumban?\nb)  Egy halmaznak 32 részhalmaza van. Hány eleme van?') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az első: a 2, a 3 és a 4, tehát három egész szám. A két végpont is számít, mert zárt az intervallum.',
        show: sor('green', 'a', '2;  3;  4      ⟶      <b>3</b> egész szám') },
      { say: 'Valós számból viszont végtelen sok van benne! Ha egész számokat kérdeznek, azokat fel kell sorolni.',
        show: jegyzet('Valós szám végtelen sok van benne, egész csak 3.') },
      { say: 'A második: egy n elemű halmaznak 2 az n-ediken részhalmaza van, tehát 2 az n-ediken egyenlő 32. A 32-t is felírjuk 2 hatványaként: 2, 4, 8, 16, 32, ez az ötödik hatvány.',
        show: [lev('2<sup>n</sup>', '32', '32 = 2<sup>5</sup>'), lev('2<sup>n</sup>', '2<sup>5</sup>')] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: n egyenlő 5. A halmaznak tehát 5 eleme van.',
        show: [indok(ALAPOK), lev('n', '5'), sor('green', 'b', 'a halmaznak <b>5</b> eleme van')] },
    ] },
    // 4
    { kicker: 'Számhalmazok', title: '3. feladat: Hová tartozik?', steps: [
      { say: 'A harmadik feladat: helyezd el a számhalmazok ábráján ezt a hat számot! 0, gyök 16, mínusz 7, három nyolcad, gyök 20, és gyök 2-ször gyök 18.',
        show: feladat(3, 1, GY, null, 'Írd be a számokat a halmazábra (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ) megfelelő részébe!\n0      √16      −7      ⅜      √20      √2 · √18') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Kezdjük! A 0 természetes szám. A gyök 16 az 4, ez is természetes szám.',
        show: [{ t: 'venn', id: 'sz', h: 480, pool: false, u: { label: 'ℝ', x: 10, y: 10, w: 1660, h: 460, lx: 1590, ly: 75 },
          sets: [{ name: 'Q', label: 'ℚ', cx: 740, cy: 240, rx: 660, ry: 215, tone: 'purple', lx: 1230, ly: 160 },
            { name: 'Z', label: 'ℤ', cx: 590, cy: 245, rx: 440, ry: 165, tone: 'green', lx: 890, ly: 185 },
            { name: 'N', label: 'ℕ', cx: 430, cy: 250, rx: 240, ry: 112, tone: 'blue', lx: 290, ly: 225 }],
          items: [{ v: '0', x: 300, y: 305, size: 60 }, { v: '√16', x: 480, y: 230, size: 60 }, { v: '√2·√18', x: 470, y: 305, size: 46 },
            { v: '−7', x: 820, y: 300, size: 60 }, { v: '⅜', x: 1170, y: 300, size: 60 }, { v: '√20', x: 1520, y: 300, size: 60 }] },
          { t: 'do', id: 'sz', put: [0, 1], hl: ['N'], delay: 2 }] },
      { say: 'A gyök 2-ször gyök 18 az gyök 36, vagyis 6. Ez a fejtörő válasza: két irracionális szám szorzata, mégis természetes szám!',
        show: [{ t: 'do', id: 'sz', put: [2] }, sor('green', '1', '√2 · √18 = √36 = 6   ∈ ℕ')] },
      { say: 'A mínusz 7 egész, de nem természetes. A három nyolcad racionális, de nem egész.', show: { t: 'do', id: 'sz', put: [3, 4], hl: ['Q'] } },
      { say: 'A gyök 20 az kettő gyök 5. A 20 nem négyzetszám, ezért ez irracionális, a ℚ-n kívülre kerül.', show: [{ t: 'do', id: 'sz', put: [5] }, sor('purple', '2', '√20 = 2√5,   a 20 nem négyzetszám   ⟹   ℝ \\ ℚ')] },
    ] },
    // 5
    { kicker: 'Egyenlőtlenségek', title: '4. feladat: Írd fel intervallummal!', steps: [
      { say: 'A negyedik feladat: írd fel intervallummal ezeket a halmazokat! Az utolsónál fordítva: az intervallumot írd fel egyenlőtlenséggel!',
        show: feladat(4, 2, GY, null, 'Írd fel intervallummal!\na)  −2 &lt; x ≤ 5      b)  x ≥ −1      c)  x &lt; 0 vagy x ≥ 4\nd)  Írd fel egyenlőtlenséggel:   [−3; 1[') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az a): a mínusz 2 nem tartozik bele, az 5 igen. Mínusz 2-től 5-ig, balról nyílt, jobbról zárt.', show: sor('blue', 'a', '−2 &lt; x ≤ 5      ⟶      <b>]−2; 5]</b>') },
      { say: 'A b): mínusz 1-től végtelenig. A mínusz 1 benne van, a végtelen felől pedig mindig nyílt.', show: sor('blue', 'b', 'x ≥ −1      ⟶      <b>[−1; ∞[</b>') },
      { say: 'A c): itt két darab van, mert a „vagy” két külön részt jelent. A 0 nincs benne, a 4 benne van.', show: sor('purple', 'c', 'x &lt; 0 vagy x ≥ 4      ⟶      <b>]−∞; 0[ ∪ [4; ∞[</b>') },
      { say: 'A d): a mínusz 3 benne van, az 1 nincs. Mínusz 3 kisebb vagy egyenlő x, és x kisebb, mint 1.', show: sor('green', 'd', '[−3; 1[      ⟶      <b>−3 ≤ x &lt; 1</b>') },
      { say: 'A leggyakoribb hiba: a végtelen mellé zárt zárójelet írni. A végtelen nem szám, sosem tartozik bele!', show: jegyzet('A ∞ mellett a zárójel <b>mindig nyílt</b>.') },
    ] },
    // 6
    { kicker: 'Intervallumok', title: '5. feladat: Komplementer is van benne', steps: [
      { say: 'Az ötödik feladat. Az alaphalmaz a valós számok halmaza. A a mínusz 2-től 3-ig tartó zárt intervallum, B a pozitív számok halmaza. Add meg az A metszet B, az A mínusz B, a B mínusz A halmazt, és A komplementerét!',
        show: feladat(5, 2, GY, null, 'U = ℝ,      A = [−2; 3],      B = ]0; ∞[\nAdd meg:   A ∩ B,   A \\ B,   B \\ A,   <span class="kom">A</span>') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Rajzoljuk fel! A felül, B alatta. A B a 0-tól jobbra tart a végtelenig, a 0 nincs benne.',
        show: [VONAL('k', -4, 6, [-2, 0, 3]),
          { t: 'do', id: 'k', szakasz: [{ a: -2, b: 3, za: true, zb: true, tone: 'blue', szint: 2, nev: 'A' }, { a: 0, b: null, za: false, tone: 'green', szint: 1, nev: 'B' }], delay: 2 }] },
      { say: 'Metszet: 0-tól 3-ig, a 0 nincs benne, a 3 igen. A mínusz B: mínusz 2-től 0-ig, és most a 0 benne marad, mert B-ben nincs!',
        show: sor('purple', '1', 'A ∩ B = <b>]0; 3]</b>      A \\ B = <b>[−2; 0]</b>') },
      { say: 'B mínusz A: ami 3-nál nagyobb. A 3 benne van A-ban, ezért kiesik. A komplementer: minden végpont átfordul.',
        show: sor('red', '2', 'B \\ A = <b>]3; ∞[</b>      <span class="kom">A</span> = <b>]−∞; −2[ ∪ ]3; ∞[</b>') },
    ] },
    // 7
    { kicker: 'Értelmezési tartomány', title: '6. feladat: Hol van értelme?', steps: [
      { say: 'A hatodik feladat az értelmezési tartományról szól. Ez a második részben a függvényes és egyenletes feladatok elején jön elő. Melyik az a legbővebb valós számhalmaz, ahol értelmezhető a kifejezés?',
        show: feladat(6, 2, GY, null, 'Add meg a legbővebb részhalmazát ℝ-nek, amelyen a kifejezés értelmezhető!\na)  √(x − 2)      b)  1 : (x + 3)      c)  √(6 − 2x)      d)  √(x + 1) : (x − 4)') },
      { say: 'Két szabályt kell észben tartani: gyök alatt nem lehet negatív szám, és nullával nem osztunk.', show: kiemelt('amber', 'Két szabály', 'gyök alatt:  ≥ 0          nevezőben:  ≠ 0') },
      SZUNET(),
    ] },
    // 8
    { kicker: 'Értelmezési tartomány', title: '6. megoldás: a) és b)', steps: [
      { say: 'Az a) részben gyök van: x mínusz 2 legalább 0. Mindkét oldalhoz hozzáadunk 2-t: x legalább 2.', show: [EGY('x − 2', '0', '≥', '+ 2'), EGY('x', '2', '≥')] },
      { say: 'Intervallummal: 2-től végtelenig, a 2 beletartozik.', show: sor('blue', 'a', '<b>[2; ∞[</b>') },
      { say: 'A b) részben a nevező nem lehet 0: x plusz 3 nem egyenlő 0. Kivonunk 3-at: x nem lehet mínusz 3.', show: [EGY('x + 3', '0', '≠', '− 3'), EGY('x', '−3', '≠')] },
      { say: 'Minden más valós szám jó.', show: sor('blue', 'b', '<b>ℝ \\ {−3}</b>') },
    ] },
    // 9
    { kicker: 'Értelmezési tartomány', title: '6. megoldás: c) és d)', steps: [
      { say: 'A c) részben 6 mínusz 2x legalább 0. Kivonunk 6-ot: mínusz 2x legalább mínusz 6. Osztunk mínusz 2-vel. Negatív számmal osztunk, ezért a reláció megfordul: x legfeljebb 3.',
        show: [EGY('6 − 2x', '0', '≥', '− 6'), EGY('−2x', '−6', '≥', ': (−2),  <b>a jel megfordul</b>'), EGY('x', '3', '≤')] },
      { say: 'Intervallummal: mínusz végtelentől 3-ig, a 3 beletartozik. A tipikus hiba, hogy a reláció megfordítását elfelejtik!', show: [sor('purple', 'c', '<b>]−∞; 3]</b>'), jegyzet('Negatív számmal osztva a reláció <b>megfordul</b>!')] },
      { say: 'A d) részben két feltétel van egyszerre. A gyök miatt x plusz 1 legalább 0, vagyis x legalább mínusz 1.', show: [EGY('x + 1', '0', '≥', '− 1'), EGY('x', '−1', '≥')] },
      { say: 'A nevező miatt x mínusz 4 nem lehet 0, vagyis x nem lehet 4.', show: [EGY('x − 4', '0', '≠', '+ 4', { uj: true }), EGY('x', '4', '≠')] },
      { say: 'Mindkét feltételnek teljesülnie kell, ezért a 4-et ki kell venni az intervallumból!', show: sor('green', 'd', '<b>[−1; 4[ ∪ ]4; ∞[</b>') },
    ] },
    // 10
    { kicker: 'Egyenlőtlenségek', title: '7. feladat: Két egyenlőtlenség egyszerre', steps: [
      { say: 'Az utolsó feladat a legnehezebb. A az x plusz 4 nagyobb, mint 2x mínusz 1 egyenlőtlenség valós megoldásainak halmaza. B a 3x plusz 6 legalább 0 egyenlőtlenségé. Add meg intervallummal az A metszet B halmazt, és sorold fel az egész elemeit!',
        show: feladat(7, 3, GY, null, 'A = {x ∈ ℝ | x + 4 &gt; 2x − 1}      B = {x ∈ ℝ | 3x + 6 ≥ 0}\nAdd meg intervallummal az A ∩ B halmazt, és sorold fel az <b>egész</b> elemeit!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az A: x plusz 4 nagyobb, mint 2x mínusz 1. Mindkét oldalból kivonunk x-et: 4 nagyobb, mint x mínusz 1. Hozzáadunk 1-et: 5 nagyobb, mint x. Tehát x kisebb, mint 5.',
        show: [EGY('x + 4', '2x − 1', '&gt;', '− x'), EGY('4', 'x − 1', '&gt;', '+ 1'), EGY('5', 'x', '&gt;', 'A = ]−∞; 5[')] },
      { say: 'A B: 3x plusz 6 legalább 0. Kivonunk 6-ot: 3x legalább mínusz 6. Osztunk 3-mal: x legalább mínusz 2.',
        show: [EGY('3x + 6', '0', '≥', '− 6', { uj: true }), EGY('3x', '−6', '≥', ': 3'), EGY('x', '−2', '≥', 'B = [−2; ∞[')] },
    ] },
    // 11
    { kicker: 'Egyenlőtlenségek', title: '7. megoldás: a metszet', steps: [
      { say: 'Jöhet a metszet! Az A mínusz végtelentől 5-ig tart, az 5 nincs benne. A B mínusz 2-től végtelenig, a mínusz 2 benne van.', show: sor('blue', '•', 'A = ]−∞; 5[      B = [−2; ∞[') },
      { say: 'A metszet: mínusz 2-től 5-ig, a mínusz 2 benne van, az 5 nincs.',
        show: [VONAL('e', -4, 7, [-2, 5]),
          { t: 'do', id: 'e', szakasz: [{ a: null, b: 5, zb: false, tone: 'blue', szint: 2, nev: 'A' }, { a: -2, b: null, za: true, tone: 'green', szint: 1, nev: 'B' }] }] },
      { say: 'Az egész elemek: mínusz 2, mínusz 1, 0, 1, 2, 3, 4. Ez hét szám. Az 5 nincs benne!',
        show: valasz('A ∩ B = <b>[−2; 5[</b>      egész elemei:  −2; −1; 0; 1; 2; 3; 4') },
    ] },
    // 12
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Intervallumos műveletnél rajzolj sávokat egymás fölé, és a végpontokat külön vizsgáld.', show: sor('blue', '1', 'sávok egymás fölé, a végpontokat <b>külön</b> nézd meg') },
      { say: 'A gyökjel nem jelent irracionális számot: előbb számold ki!', show: sor('purple', '2', 'gyökös szám: előbb egyszerűsíts, aztán dönts') },
      { say: 'Értelmezési tartománynál: gyök alatt legalább 0, nevezőben nem 0.', show: sor('amber', '3', 'gyök alatt ≥ 0,   nevező ≠ 0') },
      { say: 'És ha egész számokat kérdeznek, sorold fel őket, a végpontokra figyelve.', show: sor('green', '4', '„egész elemek” ⟶ felsorolás, a végpontokra figyelve') },
    ] },
    // 13
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét gyakorló feladatot oldottál meg! Jöjjön a házi kihívás: az A halmaz elemei azok az egész számok, amelyek nagyobbak mínusz 2-nél, és legfeljebb 2. Hány részhalmaza van A-nak? És hány olyan, amelyben benne van a 0?',
        show: { ...feladat(0, 2, GY, null, 'A = {x ∈ ℤ | −2 &lt; x ≤ 2}.\nHány részhalmaza van A-nak? Hány olyan részhalmaza van, amelyben <b>benne van a 0</b>?'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: először sorold fel A elemeit! A végeredmény 16, és ezek fele, 8 tartalmazza a 0-t.', show: jegyzet('Ötlet: A = {−1; 0; 1; 2}.   Végeredmény: 16, illetve 8') },
      { say: 'A következő témában a matematikai logikával folytatjuk. Szia!', show: eredmeny('Folytatjuk a logikával! 💪') },
    ] },
  ],
};
