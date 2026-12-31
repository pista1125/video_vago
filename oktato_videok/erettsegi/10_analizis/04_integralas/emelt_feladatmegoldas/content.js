// Érettségi · Emelt szint · 10. Analízis · 10.4 Integrálszámítás (CSAK EMELT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. okt. 3. b) (4 p), 2023. máj. 8. b), c) (4 + 5 p), 2020. okt. 5. a) (7 p),
// 2022. okt. 4. b) (5 p), 2023. máj. 9. a) (8 p), 2026. máj. 7. b) (5 p), 2021. máj. 4. b) (10 p) – összesen 48 pont,
// a pontozás a javítási-értékelési útmutatókból; házi kihívás: saját, paraméteres gyakorló feladat.
// Ugyanezen feladatok más részei más videókban (csak visszautalás): 2023. máj. 8. a) – 6.5 E FM; 2020. okt. 5. b) – 8.2 E FM;
// 2022. okt. 4. a) és 2021. máj. 4. a) – 8.1 E FM; 2026. máj. 7. a) – 8.4 E FM. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak104.js + grafikon.js.
const { lev, sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const I = require('../abrak104');

const telj = (e) => ({ ...e, teljes: true });
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // hosszú sor művelet nélkül: ne törjön meg
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const OTLET = (html) => kiemelt('amber', 'Ötlet', html);
// integráljel és a határok (a felső határ íródik előbb)
const IJ = '<span style="font-size:1.45em;line-height:1;margin-right:.05em">∫</span>';
const HAT = (a, b) => `<span style="display:inline-flex;flex-direction:column;justify-content:space-between;vertical-align:middle;font-size:.5em;line-height:1;height:2.9em;margin-right:.2em"><span>${b}</span><span>${a}</span></span>`;
const INT = (a, b, kif, v = 'x') => `${IJ}${HAT(a, b)}${kif} d${v}`;
const SZOGL = (F, a, b) => `[${F}]<span style="margin-left:.22em">${HAT(a, b)}</span>`;   // [F(x)] a-tól b-ig
const PI6 = tort('π', 6), PI56 = tort('5π', 6), PI2 = tort('π', 2);
const T = (nev) => `T<sub>${nev}</sub>`;
const GX = `${K(`(${tort('2x', 'π')})`, 2)}`;

// ---- 1. feladat és a fejtörő: sin x ----
const O1 = { from: -0.4, to: 3.7, lo: -0.5, hi: 1.4, sz: 600, lepesX: 10, racs: false };
const SZINUSZ = I.ala(G.koord({ ...O1,
  gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', nev: 'sin x', nevX: 3.45 }],
  vonalak: [{ k: 'e1', x1: Math.PI / 6, y1: -0.35, x2: Math.PI / 6, y2: 1.3, szin: 'kek' }, { k: 'e2', x1: 5 * Math.PI / 6, y1: -0.35, x2: 5 * Math.PI / 6, y2: 1.3, szin: 'kek' },
    { k: 'r1', x1: 0, y1: 1, x2: Math.PI, y2: 1, szin: 'piros' }, { k: 'r2', x1: Math.PI, y1: 0, x2: Math.PI, y2: 1, szin: 'piros' }] }),
I.reteg(O1, [{ k: 'T', f: Math.sin, a: Math.PI / 6, b: 5 * Math.PI / 6, szin: 'zold' }, { k: 'P', f: Math.sin, a: 0, b: Math.PI, szin: 'sarga' },
  { k: 'j1', xjel: 'π/6', x: Math.PI / 6 }, { k: 'j2', xjel: 'π/2', x: Math.PI / 2 }, { k: 'j3', xjel: '5π/6', x: 5 * Math.PI / 6 }, { k: 'j4', xjel: 'π', x: Math.PI }]));

// ---- 3. feladat: (x + 4)(2 − x) és x + 4 ----
const O3 = { from: -5, to: 3, lo: -2, hi: 10, sz: 600, lepesY: 2 };
const F3 = (x) => (x + 4) * (2 - x), G3 = (x) => x + 4;
const PARABOLA = I.ala(G.koord({ ...O3,
  gorbek: [{ k: 'f', f: F3, szin: 'kek', nev: 'f', nevX: -0.6 }, { k: 'g', f: G3, szin: 'lila', nev: 'g', nevX: 2.3 }],
  pontok: [{ k: 'm1', x: -4, y: 0, szin: 'piros', cimke: '(−4; 0)', bal: true }, { k: 'm2', x: 1, y: 5, szin: 'piros', cimke: '(1; 5)' }] }),
I.reteg(O3, [{ k: 'T', f: F3, g: G3, a: -4, b: 1, szin: 'sarga' }]));

// ---- 4. feladat: sin x és (2x/π)² ----
const O4 = { from: -0.25, to: 2.3, lo: -0.25, hi: 1.3, sz: 600, lepesX: 10, racs: false };
const G4 = (x) => (2 * x / Math.PI) ** 2;
const KETTO = I.ala(G.koord({ ...O4,
  gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', nev: 'f', nevX: 1.95 }, { k: 'g', f: G4, szin: 'kek', nev: 'g', nevX: 1.7 }],
  pontok: [{ k: 'p', x: Math.PI / 2, y: 1, szin: 'piros', cimke: '(π/2; 1)', bal: true }] }),
I.reteg(O4, [{ k: 'T', f: Math.sin, g: G4, a: 0, b: Math.PI / 2, szin: 'sarga' }, { k: 'j', xjel: 'π/2', x: Math.PI / 2 }]));

// ---- 5. feladat: a medence ----
const O5 = { from: -0.25, to: 1.3, lo: -0.55, hi: 0.95, sz: 600, lepesX: 0.25, lepesY: 0.25 };
const KOB = (x) => x ** 3 - x;
const MEDENCE = I.ala(G.koord({ ...O5,
  gorbek: [{ k: 'a', f: (x) => x, from: 0, to: 2 / 3, szin: 'kek', w: 7 }, { k: 'b', f: (x) => -2 * x + 2, from: 2 / 3, to: 1, szin: 'kek', w: 7 },
    { k: 'c', f: KOB, from: 0, to: 1, szin: 'lila', w: 7 }],
  pontok: [{ k: 'M', x: 2 / 3, y: 2 / 3, szin: 'piros', cimke: '(⅔; ⅔)' }] }),
I.reteg(O5, [{ k: 'H', poli: [[0, 0], [1, 0], [2 / 3, 2 / 3]], szin: 'sarga' }, { k: 'L', f: () => 0, g: KOB, a: 0, b: 1, szin: 'kek' },
  { k: 'tH', tx: '1/3', x: 0.62, y: 0.22, szin: 'sarga' }, { k: 'tL', tx: '1/4', x: 0.52, y: -0.2, szin: 'kek' }]));

// ---- 6. feladat: területfelező egyenes ----
const O6 = { from: -0.6, to: 8, lo: -6, hi: 56, sz: 600, lepesX: 1, lepesY: 10, racs: false };
const P6 = Math.cbrt(172), NEGYZET = (x) => x * x;
const FELEZO = I.ala(G.koord({ ...O6,
  gorbek: [{ k: 'f', f: NEGYZET, from: -0.6, to: 7.45, szin: 'lila' }],
  vonalak: [{ k: 'v1', x1: 1, y1: 0, x2: 1, y2: 1, szin: 'kek', szag: false }, { k: 'v7', x1: 7, y1: 0, x2: 7, y2: 49, szin: 'kek', szag: false },
    { k: 'vp', x1: P6, y1: 0, x2: P6, y2: P6 * P6, szin: 'piros', szag: false }] }),
I.reteg(O6, [{ k: 'nv', tx: 'y = x²', x: 2.6, y: 30, szin: 'lila', latszik: true }, { k: 'T1', f: NEGYZET, a: 1, b: P6, szin: 'zold' }, { k: 'T2', f: NEGYZET, a: P6, b: 7, szin: 'sarga' },
  { k: 't1', tx: '57', x: 4.3, y: 7, szin: 'zold' }, { k: 't2', tx: '57', x: 6.35, y: 17, szin: 'sarga' }]));

// ---- 7. feladat: trapéz a görbe alatt ----
const O7 = { from: -0.5, to: 5.6, lo: -0.7, hi: 5, sz: 600 };
const F7 = (x) => 0.25 * x * (x - 5) ** 2;
const TRAPEZ = I.ala(G.koord({ ...O7,
  gorbek: [{ k: 'f', f: F7, from: 0, to: 5, szin: 'lila', nev: 'f', nevX: 3.9 }],
  pontok: [{ k: 'D', x: 1, y: 4, szin: 'piros', cimke: 'D(1; 4)', bal: true }, { k: 'C', x: 3, y: 3, szin: 'piros', cimke: 'C(3; 3)' },
    { k: 'A', x: 1, y: 0, szin: 'kek', cimke: 'A', fent: false, bal: true }, { k: 'B', x: 3, y: 0, szin: 'kek', cimke: 'B', fent: false }] }),
I.reteg(O7, [{ k: 'S', f: F7, a: 0, b: 5, szin: 'kek' }, { k: 'Z', poli: [[1, 0], [3, 0], [3, 3], [1, 4]], szin: 'sarga' }]));

module.exports = {
  id: 'erettsegi_10_4_emelt_integralas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Integrálszámítás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most hét emelt szintű érettségi feladat jön az integrálra, összesen 48 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A szinuszgörbe egyetlen púpja, 0 és pí között, belefér egy pí széles, 1 magas téglalapba. A téglalap hányad részét tölti ki? A felét, a kétharmadát, vagy a háromnegyedét?',
      show: [{ t: 'emoji', e: '🌊', at: 0.1 }, { t: 'iras', text: '½?  ⅔?  ¾?', at: 0.6 }] },
    { say: 'A választ az első feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz szinuszgörbe alatti terület, paraméteres integrál, két görbe közötti terület, területfelező egyenes és valószínűség területtel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Görbe alatti terület', szo: 'szinuszgörbe' }, { html: 'Paraméteres integrál', szo: 'paraméteres' },
        { html: 'Két görbe között', szo: 'két' }, { html: 'Területfelezés, valószínűség', szo: 'területfelező' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.4', title: 'Integrálszámítás – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Terület a szinuszgörbe alatt', steps: [
      KARTYA('Az első 2024 októberéből, 4 pontért. Határozd meg a szinusz x grafikonja, az x egyenlő pí per 6 és az x egyenlő 5 pí per 6 egyenesek, valamint az x tengely által közrezárt síkidom területét!',
        1, 1, '2024. október · emelt, I. rész, 3. b)', 4,
        `b) Határozza meg az f: <b>R</b> → <b>R</b>, x ↦ sin x függvény grafikonja, az x = ${PI6} és az x = ${PI56} egyenletű egyenesek, valamint az x tengely által közrezárt korlátos síkidom területét!`),
      { say: 'Az a) rész trigonometrikus egyenlet, az a trigonometria videóiba tartozik. Az ötlet: előbb nézd meg, hogy a két határ között a szinusz pozitív-e. Ha igen, a terület egyetlen integrál.',
        show: OTLET(`előjel a határok között?   ha f(x) ≥ 0, akkor   T = ${INT('a', 'b', 'f(x)')}`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A pí per 6 és az 5 pí per 6 között a szinusz pozitív: a görbe végig az x tengely fölött van. A terület tehát a szinusz integrálja a két határ között.',
        show: [GR('s1', SZINUSZ, 'a szinuszgörbe, a π/6 és 5π/6 közötti rész alatt zölddel színezve'), cs('s1', { mutat: ['f', 'e1+e2', 'T'] }),
          lev('T', INT(PI6, PI56, 'sin x'), 'sin x &gt; 0')] },
      { say: 'A szinusz primitív függvénye mínusz koszinusz. Az 5 pí per 6 koszinusza mínusz gyök 3 per 2, a pí per 6-é gyök 3 per 2.',
        show: [lev('', SZOGL('−cos x', PI6, PI56), 'primitív függvény'), lev('', `${tort('√3', 2)} − (−${tort('√3', 2)})`, 'felső − alsó')] },
      { say: 'Gyök 3 per 2 plusz gyök 3 per 2: a terület gyök 3, körülbelül 1,73.', show: [lev('', '√3'), valasz(`T = <b>√3</b> ≈ 1,73`)] },
      { say: 'A pontozás: az integrál felírása 1, a primitív függvény 1, a behelyettesítés 1, a végeredmény 1 pont.', show: telj(pontok('felírás: 1 + primitív függvény: 1 + behelyettesítés: 1 + √3: 1')) },
      { say: 'Ellenőrzés: a terület nagyobb, mint egy 2 pí per 3 széles, 0,5 magas téglalapé, ami 1,05, és kisebb, mint egy 1 magasé, ami 2,09.',
        show: telj(ELL(`${tort('2π', 3)} · 0,5 ≈ 1,05 &lt; 1,73 &lt; ${tort('2π', 3)} · 1 ≈ 2,09 ✓`)) },
      { say: 'A tipikus hiba: a szinusz integráljának koszinuszt írnak, és mínusz gyök 3 jön ki. Negatív terület nincs!', show: telj(jegyzet('∫ sin x dx = <b>−cos x</b> + C, nem cos x: különben −√3 jön ki.')) },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a szinuszpúp', steps: [
      { say: 'És itt a videó eleji kérdés! A szinuszpúp 0 és pí között: a primitív függvény itt is mínusz koszinusz. Pínél ez 1, 0-nál mínusz 1.',
        show: [GR('s2', SZINUSZ, 'a szinuszgörbe 0 és π közötti púpja sárgával, körülötte a π × 1-es téglalap'), cs('s2', { mutat: ['f', 'r1+r2', 'P'] }),
          lev(INT(0, 'π', 'sin x'), SZOGL('−cos x', 0, 'π'), 'primitív függvény'), lev('', '1 − (−1) = 2', 'felső − alsó')] },
      { say: 'A púp területe pontosan 2. A téglalapé pí, körülbelül 3,14. A hányados 2 per pí, ez 0,64.', show: sor('purple', '!', `${tort('púp', 'téglalap')} = ${tort(2, 'π')} ≈ 0,64`) },
      { say: 'Tehát a púp a téglalapnak majdnem a kétharmadát tölti ki, egy kicsit kevesebbet.', show: valasz(`a téglalap <b>${tort(2, 'π')} ≈ 64%</b>-a: majdnem kétharmad`) },
      { say: 'Ellenőrzés: az előbbi feladat középső darabja 1,73 volt, ez kisebb a teljes púp 2-es területénél.', show: ELL('1,73 &lt; 2 ✓') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Integrál paraméteres határokkal', steps: [
      KARTYA('A második 2023 májusából, 4 plusz 5 pontért. b) Igazold, hogy tetszőleges a kisebb b esetén a 2x mínusz 1 integrálja a-tól b-ig egyenlő b mínusz a, szorozva b plusz a mínusz 1-gyel! c) Határozd meg az a és b egész paramétereket, ha ez az integrál 8!',
        2, 2, '2023. május · emelt, II. rész, 8. b), c)', '4 + 5',
        `b) Igazolja, hogy tetszőleges a &lt; b paraméterek esetén   ${INT('a', 'b', '(2x − 1)')} = (b − a)(b + a − 1).\nc) Határozza meg az a és b egész paraméterek lehetséges értékeit, ha tudjuk, hogy   ${INT('a', 'b', '(2x − 1)')} = 8   (a &lt; b).`),
      { say: 'Az a) részt, a gyökös egyenletet, a 6.5-ös emelt videóban már megoldottuk. Az ötlet: a határok most betűk, de a Newton–Leibniz-tétel ugyanúgy működik.',
        show: OTLET('betűs határok: F(b) − F(a), utána szorzattá alakítás') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: a b) rész', steps: [
      { say: 'A 2x mínusz 1 primitív függvénye x négyzet mínusz x. Behelyettesítve: b négyzet mínusz b, mínusz a négyzet mínusz a. Felbontjuk a zárójelet.',
        show: [lev(INT('a', 'b', '(2x − 1)'), SZOGL('x² − x', 'a', 'b'), 'primitív függvény'), lev('', '(b² − b) − (a² − a)', 'F(b) − F(a)'), lev('', 'b² − b − a² + a', 'zárójelbontás')] },
      { say: 'Csoportosítsunk! A b négyzet mínusz a négyzet nevezetes azonosság: b mínusz a, szorozva b plusz a-val. A maradék mínusz b plusz a, vagyis mínusz b mínusz a.',
        show: [lev('', '(b² − a²) − (b − a)', 'csoportosítás'), lev('', '(b − a)(b + a) − (b − a)', 'nevezetes azonosság')] },
      { say: 'A b mínusz a kiemelhető, és megkapjuk az állítást.', show: [lev('', '<b>(b − a)(b + a − 1)</b>', 'b − a kiemelése')] },
      { say: 'Ellenőrzés: a egyenlő 1, b egyenlő 4 esetén az integrál 16 mínusz 4 mínusz 0, az 12. A képlet 3-szor 4, az is 12.', show: ELL(`${SZOGL('x² − x', 1, 4)} = 12 − 0 = 12;    (4 − 1)(4 + 1 − 1) = 12 ✓`) },
      { say: 'A pontozás: a primitív függvény 1, a behelyettesítés 1, a szorzattá alakítás 2 pont.', show: pontok('[x² − x]: 1 + b² − b − a² + a: 1 + szorzattá alakítás: 2') },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: a c) rész', steps: [
      { say: 'Most a szorzat 8. Mivel b nagyobb a-nál, a b mínusz a pozitív, így a b plusz a mínusz 1 is pozitív. És mindkettő egész szám.',
        show: sor('blue', '1', '(b − a)(b + a − 1) = 8,    b − a &gt; 0   ⟶   b + a − 1 &gt; 0, mindkettő egész') },
      { say: 'A 8 négyféleképpen bontható két pozitív egész szorzatára: 8-szor 1, 4-szer 2, 2-szer 4, 1-szer 8. Mindegyikből egy egyenletrendszer jön.',
        show: sor('purple', '2', '8 = 8 · 1 = 4 · 2 = 2 · 4 = 1 · 8') },
      { say: 'Oldjuk meg az elsőt! b mínusz a egyenlő 8, és b plusz a mínusz 1 egyenlő 1. A másodikhoz hozzáadunk 1-et: b plusz a egyenlő 2.',
        show: [lev('I.   b − a', '8'), lev('II.   b + a − 1', '1', '+ 1'), lev('b + a', '2')] },
      { say: 'Összeadjuk a két egyenletet, az a kiesik: 2b egyenlő 10, b egyenlő 5.', show: [lev('2b', '10', ': 2     (I. + II.)', { uj: true }), lev('b', '5')] },
      { say: 'Visszaírva az elsőbe: 5 mínusz a egyenlő 8, tehát a egyenlő mínusz 3.', show: [lev('5 − a', '8', '− 5,  · (−1)     (I.-be írva)', { uj: true }), lev('a', '−3')] },
    ] },
    // 8
    { kicker: '2. feladat', title: '2. megoldás: a négy eset', steps: [
      { say: 'Foglaljuk táblázatba a négy esetet! Az első sor az előbbi: b 5, a mínusz 3.',
        show: [fej(['b − a', 'b + a − 1', 'b', 'a'], '1fr 1.3fr 1fr 1.3fr'), tabla(['8', '1', '5', '−3'], '1fr 1.3fr 1fr 1.3fr')] },
      { say: 'A többit ugyanígy számoljuk. A 4-szer 2 és a 2-szer 4 esetén 2b egyenlő 7, b 3,5 lesz, ez nem egész, nem jó. Az 1-szer 8 esetén 2b egyenlő 10, b 5, a 4.',
        show: [tabla(['4', '2', '3,5', '−0,5'], '1fr 1.3fr 1fr 1.3fr'), tabla(['2', '4', '3,5', '1,5'], '1fr 1.3fr 1fr 1.3fr'), tabla(['1', '8', '5', '4'], '1fr 1.3fr 1fr 1.3fr')] },
      { say: 'Két megoldás van: a egyenlő mínusz 3 és b egyenlő 5, vagy a egyenlő 4 és b egyenlő 5.', show: valasz('<b>a = −3, b = 5</b>   vagy   <b>a = 4, b = 5</b>') },
      { say: 'Ellenőrzés: x négyzet mínusz x 5-nél 20, mínusz 3-nál 12, 4-nél is 12. Mindkét esetben a különbség 8.', show: ELL('F(5) = 20,   F(−3) = 12,   F(4) = 12:   20 − 12 = 8 ✓') },
      { say: 'A pontozás: a pozitív tényező 1, a négy szorzat 1, a táblázat 2, a két megoldás 1 pont. A tipikus hiba: csak az egyik megoldást adják meg.', show: pontok('előjel: 1 + 8 négy felbontása: 1 + táblázat: 2 + két megoldás: 1') },
    ] },
    // 9
    { kicker: '3. feladat', title: 'Parabola és egyenes közötti terület', steps: [
      KARTYA('A harmadik 2020 októberéből, 7 pontért. Adott az f x egyenlő x plusz 4-szer 2 mínusz x, és a g x egyenlő x plusz 4 függvény. Határozd meg a két grafikon által közrezárt síkidom területét!',
        3, 2, '2020. október · emelt, II. rész, 5. a)', 7,
        `Adott négy, a valós számok halmazán értelmezett függvény:\nf(x) = (x + 4)(2 − x)      g(x) = x + 4      h(x) = ${K('x', 2)} − 4      i(x) = |x| − 4\na) Határozza meg az f és g függvények grafikonja által közrezárt korlátos síkidom területét!`),
      { say: 'A b) részt, a zérushelyek gráfját, a 8.2-es emelt videóban oldottuk meg. Itt a recept: metszéspontok, melyik van felül, felső mínusz alsó.',
        show: OTLET('metszéspontok ⟶ melyik van felül? ⟶ T = ∫ (felső − alsó) dx') },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'A metszéspontok: x plusz 4-szer 2 mínusz x egyenlő x plusz 4. Felbontjuk a zárójelet: mínusz x négyzet mínusz 2x plusz 8 egyenlő x plusz 4.',
        show: [GR('p3', PARABOLA, 'az f parabola és a g egyenes, metszéspontjaik (−4; 0) és (1; 5)'), cs('p3', { mutat: ['f', 'g'] }),
          lev('(x + 4)(2 − x)', 'x + 4', 'zárójelbontás'), lev('−x² − 2x + 8', 'x + 4', '+ x² + 2x − 8')] },
      { say: 'Jobbra rendezünk: 0 egyenlő x négyzet plusz 3x mínusz 4. A megoldóképlettel mínusz 3 plusz-mínusz gyök alatt 9 plusz 16, per 2. A gyökök mínusz 4 és 1.',
        show: [cs('p3', { mutat: ['m1+m2'] }), lev('0', 'x² + 3x − 4', 'megoldóképlet'), lev('x', tort('−3 ± √(9 + 16)', 2)), lev('x', '−4  vagy  1')] },
      { say: 'Melyik van felül? x egyenlő 0-nál a parabola 8, az egyenes 4: a parabola van felül.',
        show: [cs('p3', { mutat: ['T'] }), sor('purple', '!', 'f(0) = 8 &gt; g(0) = 4   ⟶   a parabola van felül')] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. megoldás: a terület', steps: [
      { say: 'A felső mínusz alsó: mínusz x négyzet mínusz 2x plusz 8, mínusz x plusz 4. Összevonva mínusz x négyzet mínusz 3x plusz 4. Ezt integráljuk mínusz 4-től 1-ig.',
        show: [lev('f(x) − g(x)', '−x² − 2x + 8 − (x + 4)', 'zárójelbontás, összevonás'), lev('', '−x² − 3x + 4'), lev('T', INT('−4', 1, '(−x² − 3x + 4)'), 'felső − alsó', { uj: true, tone: 'purple' })] },
      { say: 'A primitív függvény mínusz x köb per 3, mínusz 3x négyzet per 2, plusz 4x.', show: lev('', SZOGL(`−${tort('x³', 3)} − ${tort('3x²', 2)} + 4x`, '−4', 1), 'primitív függvény', { tone: 'purple' }) },
      { say: '1-nél 13 hatod, mínusz 4-nél mínusz 56 harmad. A különbségük 13 hatod plusz 112 hatod.',
        show: [lev('', `${tort(13, 6)} − (−${tort(56, 3)})`, 'F(1) − F(−4)', { tone: 'purple' }), lev('', `${tort(13, 6)} + ${tort(112, 6)}`, 'közös nevező: 6', { tone: 'purple' })] },
      { say: 'A terület 125 hatod, körülbelül 20,83.', show: valasz(`T = <b>${tort(125, 6)}</b> ≈ 20,83`) },
      { say: 'Ellenőrzés a gyorsképlettel: a különbség főegyütthatója mínusz 1, a metszéspontok távolsága 5. 1 per 6-szor 125, az 125 hatod.', show: telj(ELL(`${tort(1, 6)} · ${K(5, 3)} = ${tort(125, 6)} ✓`)) },
      { say: 'A pontozás: a metszéspontok egyenlete 2, a gyökök 1, az integrál felírása 1, a primitív függvény és a behelyettesítés 2, az eredmény 1 pont. A tipikus hiba: alsó mínusz felső, és mínusz 125 hatod jön ki. Terület nem lehet negatív!', show: telj(pontok('egyenlet: 2 + gyökök: 1 + felírás: 1 + számolás: 2 + 125/6: 1')) },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Szinusz és parabola között', steps: [
      KARTYA('A negyedik 2022 októberéből, 5 pontért. f x egyenlő szinusz x, g x egyenlő 2x per pí a négyzeten. Határozd meg a két grafikon által közbezárt síkidom területét, ha x 0 és pí per 2 között van!',
        4, 2, '2022. október · emelt, I. rész, 4. b)', 5,
        `Adott az  f(x) = sin x  és a  g(x) = ${GX}  függvény (x ∈ <b>R</b>).\nb) Határozza meg a két függvény grafikonja által közbezárt síkidom területét, ha x ∈ [0; ${PI2}]!`),
      { say: 'Az a) részben, a 8.1-es emelt videóban, már beláttuk: mindkét grafikon átmegy az origón és a pí per 2; 1 ponton. Ezek a metszéspontok, köztük a szinusz van felül.',
        show: OTLET(`metszéspontok: (0; 0) és (${PI2}; 1)   ⟶   T = ${INT(0, PI2, '(f(x) − g(x))')}`) },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A g x-et írjuk át: 4 per pí négyzet, szorozva x négyzettel. Így már hatványfüggvény, konstans szorzóval. A terület a felső mínusz alsó integrálja.',
        show: [GR('k4', KETTO, 'a szinusz fent, a parabola lent, a köztük lévő rész sárgával'), cs('k4', { mutat: ['f', 'g', 'p', 'T'] }),
          lev('g(x)', `${tort(4, 'π²')} x²`, 'négyzetre emelés'), lev('T', NW(INT(0, PI2, `(sin x − ${tort(4, 'π²')} x²)`)), null, { uj: true, tone: 'purple' })] },
      { say: 'A primitív függvény mínusz koszinusz x, mínusz 4 per pí négyzet szorozva x köb per 3-mal.',
        show: lev('', NW(SZOGL(`−cos x − ${tort(4, 'π²')} · ${tort('x³', 3)}`, 0, PI2)), null, { tone: 'purple' }) },
      { say: 'Pí per 2-nél: a koszinusz 0, a második tag pí per 6. 0-nál mínusz 1 mínusz 0.',
        show: lev('', `(0 − ${tort('π', 6)}) − (−1)`, 'felső − alsó', { tone: 'purple' }) },
      { say: 'A terület 1 mínusz pí per 6, körülbelül 0,476.', show: [lev('', `1 − ${tort('π', 6)}`, 'összevonás', { tone: 'purple' }), valasz(`T = <b>1 − ${tort('π', 6)}</b> ≈ 0,476`)] },
      { say: 'Ellenőrzés: a szinusz alatti terület itt 1, a parabola alatti pí per 6, körülbelül 0,524. A különbség 0,476.', show: telj(ELL(`${INT(0, PI2, 'sin x')} = 1,   ${INT(0, PI2, 'g(x)')} = ${tort('π', 6)} ≈ 0,524:   1 − 0,524 = 0,476 ✓`)) },
      { say: 'A pontozás: a felírás 1, a primitív függvény 2, a behelyettesítés 1, az eredmény 1 pont. A tipikus hiba: a g-t nem bontják fel, és a zárójel négyzetét próbálják egyben integrálni.', show: telj(pontok('felírás: 1 + primitív függvény: 2 + behelyettesítés: 1 + eredmény: 1')) },
    ] },
    // 14
    { kicker: '5. feladat', title: 'A medence alapterülete', steps: [
      KARTYA('Az ötödik 2023 májusából, 8 pontért. Egy medencét az y egyenlő x és az y egyenlő mínusz 2x plusz 2 egyenes, valamint az y egyenlő x köb mínusz x görbe fog közre. Mekkora a medence alapterülete, ha a 0; 0 és az 1; 0 pont távolsága a valóságban 12 méter?',
        5, 3, '2023. május · emelt, II. rész, 9. a)', 8,
        'Az ábrán egy medence méretarányos (kicsinyített) felülnézeti tervrajza látható. A medencét az y = x és az y = –2x + 2 egyenletű egyenes, valamint az y = x³ − x (0 ≤ x ≤ 1) egyenletű görbe fogja közre.\na) Számítsa ki, hogy mekkora a tervezett medence alapterülete, ha a tervrajzon látható (0; 0) és (1; 0) pontok távolsága a valóságban 12 méter lesz!'),
      { say: 'Az ötlet: az x tengely két részre vágja a medencét. Fölötte egy háromszög, alatta a görbe és a tengely közötti rész. És a végén ne felejtsd el a méretarányt!',
        show: OTLET('x tengely fölött: háromszög · alatta: integrál · a végén: méretarány a területre') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A felső rész háromszög, a harmadik csúcsa a két egyenes metszéspontja: x egyenlő mínusz 2x plusz 2. Hozzáadunk 2x-et, és osztunk 3-mal: x kétharmad. Mivel y egyenlő x, az y is kétharmad.',
        show: [GR('m5', MEDENCE, 'a medence: fent egy háromszög, lent a görbe és az x tengely közötti rész'), cs('m5', { mutat: ['a', 'b', 'c', 'M'] }),
          lev('x', '−2x + 2', '+ 2x'), lev('3x', '2', ': 3'), lev('x', tort(2, 3), `y = x = ${tort(2, 3)}`)] },
      { say: 'A háromszög alapja 1, magassága kétharmad. A területe egyharmad.', show: [cs('m5', { mutat: ['H', 'tH'] }), lev(T('háromszög'), `${tort(1, 2)} · 1 · ${tort(2, 3)} = ${tort(1, 3)}`, 'alap · magasság / 2', { uj: true })] },
      { say: 'Az alsó rész: a görbe az x tengely alatt van, ezért mínusz előjellel integrálunk. A primitív függvény x a negyediken per 4 mínusz x négyzet per 2.',
        show: [cs('m5', { mutat: ['L', 'tL'] }), lev(T('alsó'), NW(`−${INT(0, 1, '(x³ − x)')}`), null, { uj: true, tone: 'purple' }), lev('', `−${SZOGL(`${tort('x⁴', 4)} − ${tort('x²', 2)}`, 0, 1)}`, 'primitív függvény', { tone: 'purple' })] },
      { say: '1-nél egynegyed mínusz egyketted, 0-nál 0. A mínusz jellel az eredmény egynegyed.', show: lev('', `−(${tort(1, 4)} − ${tort(1, 2)}) = ${tort(1, 4)}`, 'felső − alsó', { tone: 'purple' }) },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: a méretarány', steps: [
      { say: 'A tervrajzon a terület egyharmad plusz egynegyed, közös nevezőn 4 tizenketted plusz 3 tizenketted, az 7 tizenketted.',
        show: [lev('T<sub>rajz</sub>', `${tort(1, 3)} + ${tort(1, 4)}`, 'közös nevező: 12'), lev('', `${tort(4, 12)} + ${tort(3, 12)} = ${tort(7, 12)}`)] },
      { say: 'Egy egység a valóságban 12 méter, ezért egy területegység 12-szer 12, vagyis 144 négyzetméter.', show: sor('green', '!', '1 egység = 12 m   ⟶   1 területegység = 12² = 144 m²') },
      { say: 'A medence alapterülete 7 tizenketted szorozva 144-gyel, az 84 négyzetméter.', show: [lev('T', `${tort(7, 12)} · 144 = 84`, 'm²', { tone: 'green' }), valasz('T = <b>84 m²</b>')] },
      { say: 'A pontozás: a háromszög felismerése, a metszéspont és a háromszög területe 1-1, az integrál felírása és az egynegyed 1-1, a hét tizenketted, a 144 és a 84 is 1-1 pont. A tipikus hiba: 12-vel szoroznak, nem 144-gyel.',
        show: telj(pontok('háromszög: 3 + integrál: 2 + 7/12: 1 + 144 m²: 1 + 84 m²: 1')) },
    ] },
    // 17
    { kicker: '6. feladat', title: 'A területfelező egyenes', steps: [
      KARTYA('A hatodik 2026 májusából, 5 pontért. Egy síkidomot az y egyenlő x négyzet parabola, az x tengely, valamint az x egyenlő 1 és az x egyenlő 7 egyenesek határolnak. Melyik y tengellyel párhuzamos egyenes felezi a területét?',
        6, 3, '2026. május · emelt, II. rész, 7. b)', 5,
        'Egy síkidomot az y = x² egyenletű parabola, az x tengely, valamint az x = 1 és az x = 7 egyenletű egyenesek határolnak.\nb) Határozza meg annak az y tengellyel párhuzamos egyenesnek az egyenletét, amelyik a síkidom területét felezi!'),
      { say: 'Az a) részt, a konkáv függvényeket, a 8.4-es emelt videóban láttad, a c) rész a függvényvizsgálathoz tartozik. Az ötlet: először a teljes terület, aztán az x egyenlő p egyenesig vett terület legyen a fele.',
        show: OTLET(`x = p:   ${INT(1, 'p', 'x²')} = ${tort('T', 2)}`) },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az 1 és 7 között a parabola az x tengely fölött van. A teljes terület: x köb per 3, 343 harmad mínusz egyharmad, az 114.',
        show: [GR('f6', FELEZO, 'az x² parabola alatti terület 1 és 7 között, a felező egyenes két 57-es részre vágja'), cs('f6', { mutat: ['f', 'v1+v7'] }),
          lev('T', INT(1, 7, 'x²')), lev('', SZOGL(tort('x³', 3), 1, 7), 'primitív függvény'), lev('', `${tort(343, 3)} − ${tort(1, 3)} = 114`, 'F(7) − F(1)')] },
      { say: 'A felező egyenes x egyenlő p. Az 1-től p-ig vett terület ugyanígy p köb per 3 mínusz egyharmad. Ez legyen a 114 fele, 57.',
        show: [cs('f6', { mutat: ['vp', 'T1+t1', 'T2+t2'] }), lev(INT(1, 'p', 'x²'), tort('p³ − 1', 3), 'F(p) − F(1)', { uj: true, tone: 'purple' }), lev(tort('p³ − 1', 3), '57', '· 3', { tone: 'purple' })] },
      { say: 'Szorzunk 3-mal: p köb mínusz 1 egyenlő 171. Hozzáadunk 1-et: p köb egyenlő 172. Köbgyököt vonunk: p a köbgyök 172, körülbelül 5,56.',
        show: [lev('p³ − 1', '171', '+ 1', { tone: 'purple' }), lev('p³', '172', '∛', { tone: 'purple' }), lev('p', '∛172 ≈ 5,56', null, { tone: 'purple' })] },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. válasz és pontozás', steps: [
      { say: 'A területfelező egyenes egyenlete: x egyenlő köbgyök 172.', show: valasz('x = <b>∛172</b> ≈ 5,56') },
      { say: 'Ellenőrzés: a jobb oldali rész 343 mínusz 172 per 3, az 171 per 3, vagyis 57. A két fél egyenlő.', show: telj(ELL(`${INT('∛172', 7, 'x²')} = ${tort('343 − 172', 3)} = 57 ✓`)) },
      { say: 'A pontozás: a teljes terület 2, a p-s integrál 1, az egyenlet 1, a megoldás 1 pont. A tipikus hiba: a felezőt a 4-nél, az intervallum közepén húzzák meg. De a parabola jobbra meredekebb, így ott több a terület!',
        show: [telj(pontok('114: 2 + felírás: 1 + (p³ − 1)/3 = 57: 1 + p = ∛172: 1')), telj(jegyzet('x = 4 nem jó: a parabola jobbra gyorsabban nő, a felező jobbra tolódik.'))] },
    ] },
    // 20
    { kicker: '7. feladat', title: 'Valószínűség területtel', steps: [
      KARTYA('A hetedik, a legtöbb pontos, 2021 májusából, 10 pontért. Az y egyenlő 0,25 x szorozva x mínusz 5 a négyzeten görbe és az x tengely egy síkidomot fog közre. Az ABCD derékszögű trapéz egyik szára az A 1; 0 és a B 3; 0 pont, a másik két csúcsa a görbén van. Mennyi a valószínűsége, hogy a síkidom egy véletlen pontja a trapézban van?',
        7, 3, '2021. május · emelt, I. rész, 4. b)', 10,
        `Adott az  y = 0,25x${K('(x − 5)', 2)}  (0 ≤ x ≤ 5) egyenletű görbe.\nAz ABCD derékszögű trapéz egyik szárának két végpontja az A(1; 0), illetve a B(3; 0) pont, a másik két csúcsa pedig a megadott görbén van, az ábra szerint. A megadott görbe és az x tengely [0; 5] szakasza egy korlátos síkidomot fog közre.\nb) Ha véletlenszerűen kiválasztjuk ennek a korlátos síkidomnak egy pontját, akkor mennyi a valószínűsége, hogy a kiválasztott pont a trapéznak is pontja lesz?`),
      { say: 'Az a) részt a 8.1-es emelt videóban oldottuk meg. Ez geometriai valószínűség: a kedvező terület osztva a teljes területtel. A teljes területhez integrál kell, a trapézhoz nem.',
        show: OTLET(`P = ${tort('T<sub>trapéz</sub>', 'T<sub>síkidom</sub>')}`) },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: a síkidom területe', steps: [
      { say: 'Először a görbe alatti terület 0-tól 5-ig. Integrálás előtt bontsuk ki a zárójelet: x szorozva x mínusz 5 a négyzeten, az x köb mínusz 10 x négyzet plusz 25x.',
        show: [GR('t7', TRAPEZ, 'a görbe alatti síkidom kékkel, benne a sárga ABCD trapéz'), cs('t7', { mutat: ['f', 'S'] }),
          lev(`x${K('(x − 5)', 2)}`, NW('x(x² − 10x + 25)'), null), lev('', NW('x³ − 10x² + 25x'), null)] },
      { say: 'A 0,25 konstans szorzó, kiemeljük. A többit tagonként integráljuk: x a negyediken per 4, mínusz 10-szer x köb per 3, plusz 25-ször x négyzet per 2.',
        show: [lev('T<sub>síkidom</sub>', NW(`0,25 · ${INT(0, 5, '(x³ − 10x² + 25x)')}`), null, { uj: true, tone: 'purple' }), lev('', NW(`0,25 · ${SZOGL(`${tort('x⁴', 4)} − ${tort('10x³', 3)} + ${tort('25x²', 2)}`, 0, 5)}`), null, { tone: 'purple' })] },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: a behelyettesítés', steps: [
      { say: 'Az 5-öt írjuk be a szögletes zárójelbe, a 0-nál minden tag 0. 625 per 4, mínusz 1250 per 3, plusz 625 per 2.',
        show: lev('F(5) − F(0)', `${tort(625, 4)} − ${tort(1250, 3)} + ${tort(625, 2)}`, 'közös nevező: 12') },
      { say: 'Közös nevezőn 1875 mínusz 5000 plusz 3750 tizenketted, vagyis 625 per 12.', show: lev('', `${tort('1875 − 5000 + 3750', 12)} = ${tort(625, 12)}`) },
      { say: 'Ennek a negyede a terület: 625 per 48, körülbelül 13,02.',
        show: [lev('T<sub>síkidom</sub>', `0,25 · ${tort(625, 12)} = ${tort(625, 48)}`, null, { uj: true, tone: 'purple' }), valasz(`T<sub>síkidom</sub> = <b>${tort(625, 48)}</b> ≈ 13,02`)] },
      { say: 'Ellenőrzés: a görbe a legmagasabb pontján is 4,63 alatt marad, és egy 5 széles, 4,63 magas téglalap területe 23,1. A 13,02 ennél kisebb, rendben.',
        show: telj(ELL('13,02 &lt; 5 · 4,63 ≈ 23,1 ✓')) },
    ] },
    // 23
    { kicker: '7. feladat', title: '7. megoldás: a trapéz és a valószínűség', steps: [
      { say: 'A D pont első koordinátája 1: a második 0,25-ször 1-szer 16, az 4. A C első koordinátája 3: 0,25-ször 3-szor 4, az 3.',
        show: [GR('t7', TRAPEZ, 'a görbe alatti síkidom, benne az ABCD trapéz'), cs('t7', { mutat: ['f', 'S', 'A+B', 'D+C', 'Z'] }),
          lev('y<sub>D</sub>', `0,25 · 1 · ${K('(−4)', 2)} = 4`, 'x = 1'), lev('y<sub>C</sub>', `0,25 · 3 · ${K('(−2)', 2)} = 3`, 'x = 3')] },
      { say: 'A trapéz alapjai 4 és 3, a magassága az AB szakasz, 2. A területe 4 plusz 3 per 2, szorozva 2-vel: 7.', show: lev('T<sub>trapéz</sub>', `${tort('4 + 3', 2)} · 2 = 7`, 'm = AB = 2', { uj: true, tone: 'purple' }) },
      { say: 'A valószínűség 7 osztva 625 per 48-cal. A tört reciprokával szorzunk: 7-szer 48 per 625, az 336 per 625, körülbelül 0,538.',
        show: [lev('P', `7 : ${tort(625, 48)}`, 'szorzás a reciprokkal', { uj: true, tone: 'green' }), lev('', `${tort('7 · 48', 625)} = ${tort(336, 625)}`, null, { tone: 'green' }), valasz(`P = ${tort(336, 625)} ≈ <b>0,538</b>`)] },
      { say: 'Ellenőrzés: a valószínűség 0 és 1 között van, és a trapéz tényleg a síkidom kicsivel több mint felét fedi le.', show: telj(ELL('0 &lt; 0,538 &lt; 1, a trapéz a síkidom fele körül ✓')) },
      { say: 'A pontozás: a hányados gondolata 1, a síkidom területe 5, a két csúcs 1-1, a trapéz területe 1, a valószínűség 1 pont. A tipikus hiba: a szorzatot kibontás nélkül, tényezőnként integrálják. Szorzatra nincs ilyen szabály!', show: telj(pontok('hányados: 1 + 625/48: 5 + D: 1 + C: 1 + trapéz: 1 + valószínűség: 1')) },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Terület előtt mindig nézd meg az előjelet: ha a görbe az x tengely alatt van, mínusz előjellel integrálj.', show: sor('blue', '1', 'előjel! az x tengely alatt: −∫ (medence)') },
      { say: 'Két görbénél először a metszéspontok, aztán felső mínusz alsó.', show: sor('purple', '2', 'metszéspontok ⟶ felső − alsó') },
      { say: 'Paraméteres feladatnál a Newton–Leibniz-tétel betűkkel is működik, utána egyenletet oldasz meg. Egész megoldásoknál gondolj a szorzattá alakításra.', show: sor('green', '3', 'betűs határ ⟶ egyenlet;  egész megoldás ⟶ szorzatra bontás') },
      { say: 'Szöveges feladatnál a végén ne felejtsd el a mértékegységet és a méretarányt: a területnél négyzetesen kell szorozni.', show: sor('amber', '4', 'méretarány a területre: λ² (12 m ⟶ 144 m²)') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű érettségi feladat, 48 pont! Jöjjön a házi kihívás. Az f x egyenlő p x mínusz x négyzet parabola és az x tengely egy tartományt zár közre. Mekkora a pozitív p, ha a terület 32 harmad?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Mekkora a p &gt; 0 paraméter értéke, ha az f(x) = px − x² parabola és az x tengely által közrezárt tartomány területe ${tort(32, 3)} területegység?` } },
      { say: 'Segítség: a zérushelyek 0 és p. A terület p köb per 6 lesz.', show: jegyzet(`Tipp: px − x² = x(p − x) = 0  ⟶  x = 0, x = p;   ${INT(0, 'p', '(px − x²)')} = ?`) },
      { say: 'Ezzel az integrálszámítás végére értünk. Ügyes voltál, szia!', show: eredmeny('Kész: integrálszámítás! 🎉') },
    ] },
  ],
};

