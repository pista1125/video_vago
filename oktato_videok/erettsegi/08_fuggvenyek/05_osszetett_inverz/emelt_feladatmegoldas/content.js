// Érettségi · 8. Függvények · 8.5 Összetett és inverz függvény (CSAK EMELT SZINT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. máj. I. 1. c) (3 pont) és 2021. máj. II. 7. c) (4 pont) – a pontozás a javítási-értékelési
// útmutatókból; öt saját, emelt szintű gyakorló feladat és a házi kihívás.
// Más videóban már szerepel (csak visszautalás): 2023. máj. emelt 8. a) – 6.5 E feladatmegoldó; 2024. máj. emelt 1. b) – másik videó.
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 28.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev, fej, tabla } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak85');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K3 = (x) => `${x}<sup>3</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const LILA = { tone: 'purple' }, UJL = { uj: true, tone: 'purple' };
const INV = 'f<sup>−1</sup>';
const DI = 'D<sub>f<sup>−1</sup></sub>', RI = 'R<sub>f<sup>−1</sup></sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 560 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// ---- 3. feladat (2021. máj. emelt 7. c)): a feladatlap grafikonja, köbös Hermite-ívekkel közelítve ----
const PT = [[-2, -2, 0], [-1, -1, 1.5], [0, 1, 1.6], [1, 2, 0], [2, 2.8, 1.3], [3, 5, 3]];
const F7 = (x) => {
  if (x < -2 - 1e-9 || x > 3 + 1e-9) return NaN;
  let i = Math.min(PT.length - 2, Math.max(0, Math.floor(x + 2)));
  const [x0, y0, m0] = PT[i], [x1, y1, m1] = PT[i + 1], h = x1 - x0, t = (x - x0) / h;
  return (2 * t ** 3 - 3 * t ** 2 + 1) * y0 + (t ** 3 - 2 * t ** 2 + t) * h * m0 + (-2 * t ** 3 + 3 * t ** 2) * y1 + (t ** 3 - t ** 2) * h * m1;
};
const O7 = { from: -3, to: 6, lo: -3, hi: 6, w: 700, h: 690, sz: 540 };
const GR7 = G.koord({ ...O7,
  gorbek: [{ k: 'f', f: F7, from: -2, to: 3, szin: 'kek', nev: 'f', nevX: 1.55, latszik: true },
    { k: 'yx', f: (x) => x, szin: 'sarga', szag: true, nev: 'y = x', nevX: 4.6 },
    { k: 'fi', f: K.inv(F7, -2, 3), from: -2, to: 5, szin: 'lila', nev: 'f⁻¹', nevX: 4.2 }],
  pontok: [{ k: 'a', x: -2, y: -2, szin: 'kek', latszik: true }, { k: 'b', x: 3, y: 5, szin: 'kek', latszik: true },
    { k: 'bi', x: 5, y: 3, szin: 'lila', cimke: '(5; 3)', fent: false }, { k: 'n', x: 0, y: 1, szin: 'kek', cimke: '(0; 1)', bal: true },
    { k: 'ni', x: 1, y: 0, szin: 'lila', cimke: '(1; 0)', fent: false }],
  sav: [] });

// ---- 6. feladat: szűkített parabola és inverze ----
const O6 = { from: 0, to: 8, lo: 0, hi: 8, w: 620, h: 610, sz: 520 };
const GR6 = G.koord({ ...O6,
  gorbek: [{ k: 'f', f: (x) => (x - 3) ** 2 + 1, from: 3, szin: 'kek', nev: 'f', nevX: 5.2 },
    { k: 'yx', f: (x) => x, szin: 'sarga', szag: true, nev: 'y = x', nevX: 6.6 },
    { k: 'fi', f: (x) => 3 + Math.sqrt(x - 1), from: 1, szin: 'lila', nev: 'f⁻¹', nevX: 7.1 }],
  pontok: [{ k: 'a', x: 3, y: 1, szin: 'kek', cimke: '(3; 1)', fent: false }, { k: 'ai', x: 1, y: 3, szin: 'lila', cimke: '(1; 3)', bal: true },
    { k: 'm', x: 5, y: 5, szin: 'zold', cimke: '(5; 5)', bal: true }] });

// ---- fejtörő: 5 − x ----
const OF = { from: -1, to: 6, lo: -1, hi: 6, w: 560, h: 550, sz: 460 };
const GRF = G.koord({ ...OF,
  gorbek: [{ k: 'yx', f: (x) => x, szin: 'sarga', szag: true, nev: 'y = x', nevX: 4.6 },
    { k: 'f', f: (x) => 5 - x, szin: 'kek', w: 12, nev: 'f = f⁻¹', nevX: 3.6 }, { k: 'fi', f: (x) => 5 - x, szin: 'lila', szag: true, w: 6 }] });

module.exports = {
  id: 'erettsegi_8_5_emelt_osszetett_inverz_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Összetett és inverz függvény – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban az összetett és az inverz függvénnyel ismerkedtél. Most két igazi emelt érettségi feladatrészen gyakorolunk, ez 7 pont, és jön öt érettségi szintű gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Az f x egyenlő 5 mínusz x függvény grafikonja és az inverzének grafikonja hány pontban metszi egymást?',
      show: [{ t: 'iras', text: 'f(x) = 5 − x', at: 0.25 }, { t: 'iras', text: 'f és f⁻¹ közös pontjai: hány?', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a hatodik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz összetett függvény képlete és értelmezési tartománya, inverz képlettel és grafikonról, és az f x egyenlő f inverz x egyenlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Összetett függvény', szo: 'összetett' }, { html: 'Inverz grafikonról', szo: 'grafikonról' },
        { html: 'Inverz képlete', szo: 'képlettel' }, { html: 'f(x) = f⁻¹(x)', szo: 'egyenlet' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8.5', title: 'Összetett és inverz függvény – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Inverz értelmezési tartománya', steps: [
      KARTYA('Az első feladat 2024 májusából, 3 pontért. A h függvény értelmezési tartománya az egyjegyű pozitív prímszámok halmaza, és h x egyenlő 2 az x mínusz 3-adikon. Add meg a h inverzének értelmezési tartományát!', 1, 1,
        '2024. május · emelt, I. rész, 1. c)', 3,
        'Legyen a h függvény értelmezési tartománya az egyjegyű pozitív prímszámok halmaza, és legyen  h(x) = 2<sup>x − 3</sup>.\nc) Határozza meg a h függvény inverzfüggvényének az értelmezési tartományát!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az ötlet: az inverz értelmezési tartománya a h értékkészlete. Képlet nem is kell!', show: kiemelt('amber', 'Ötlet', 'D<sub>h<sup>−1</sup></sub> = R<sub>h</sub>   –   elég kiszámolni a h értékeit') },
      { say: 'Az egyjegyű pozitív prímszámok: 2, 3, 5 és 7. Az 1 nem prím!', show: sor('blue', '•', 'D<sub>h</sub> = {2; 3; 5; 7}') },
      { say: 'Behelyettesítek. A 2-ben: 2 a 2 mínusz 3-adikon, az 2 a mínusz egyediken, vagyis egyketted. A 3-ban: 2 a nulladikon, az 1.', show: [lev('h(2)', '2<sup>2 − 3</sup> = 2<sup>−1</sup> = 0,5'), lev('h(3)', '2<sup>3 − 3</sup> = 2<sup>0</sup> = 1')] },
      { say: 'Az 5-ben: 2 a másodikon, az 4. A 7-ben: 2 a negyediken, az 16.', show: [lev('h(5)', '2<sup>5 − 3</sup> = 2<sup>2</sup> = 4'), lev('h(7)', '2<sup>7 − 3</sup> = 2<sup>4</sup> = 16')] },
      { say: 'Négy különböző érték: a h kölcsönösen egyértelmű, van inverze. Az inverz értelmezési tartománya ez a négy szám.', show: valasz('D<sub>h<sup>−1</sup></sub> = {0,5;  1;  4;  16}') },
      { say: 'A pontozás: 1 pont az értelmezési tartomány, 1 pont a gondolat, hogy az inverz értelmezési tartománya a h értékkészlete, és 1 pont az eredmény.', show: pontok('D<sub>h</sub> = {2; 3; 5; 7}: 1;   D<sub>h<sup>−1</sup></sub> = R<sub>h</sub>: 1;   {0,5; 1; 4; 16}: 1 pont') },
      { say: 'A tipikus hiba: a 2, 3, 5, 7 halmazt írják válasznak. Az a h értelmezési tartománya, az inverznél ez az értékkészlet lesz!', show: jegyzet('{2; 3; 5; 7} az inverz értékkészlete, nem az értelmezési tartománya!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Összetett függvény két sorrendben', steps: [
      KARTYA('A második egy gyakorló feladat. f x egyenlő 2x mínusz 5, g x egyenlő x négyzet plusz x. Számold ki a két összetett függvény értékét a 2-ben, add meg a képletüket, és oldd meg az f g x egyenlő 7 egyenletet!', 2, 1, GY, null,
        `Adott az  f(x) = 2x − 5  és a  g(x) = ${N('x')} + x  függvény (x ∈ ℝ).\na) Számítsd ki az (f ∘ g)(2) és a (g ∘ f)(2) értéket!\nb) Add meg az (f ∘ g)(x) és a (g ∘ f)(x) hozzárendelési szabályát!\nc) Mely x valós számokra teljesül, hogy (f ∘ g)(x) = 7?`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a) és b)', steps: [
      { say: 'Az a) részben: f kör g a 2-ben az f g 2. Belül kezdünk: g 2 egyenlő 4 plusz 2, az 6. Aztán f 6 egyenlő 12 mínusz 5, vagyis 7.', show: [lev('(f ∘ g)(2)', 'f(g(2)) = f(6)', 'g(2) = 4 + 2 = 6'), lev('', '2 · 6 − 5 = 7')] },
      { say: 'Fordítva: f 2 egyenlő 4 mínusz 5, vagyis mínusz 1. Aztán g mínusz 1 egyenlő 1 mínusz 1, vagyis 0.', show: [lev('(g ∘ f)(2)', 'g(f(2)) = g(−1)', 'f(2) = 4 − 5 = −1'), lev('', `${N('(−1)')} + (−1) = 0`)] },
      { say: 'A b) részben az f képletébe az x helyére beírom a teljes g x-et: 2-szer x négyzet plusz x, mínusz 5. Felbontom a zárójelet: 2x négyzet plusz 2x mínusz 5.',
        show: [lev('(f ∘ g)(x)', `2(${N('x')} + x) − 5`, 'zárójelbontás', UJL), lev('', `2${N('x')} + 2x − 5`, null, LILA)] },
      { say: 'A g képletébe az f x-et írom: 2x mínusz 5 a négyzeten, plusz 2x mínusz 5. Kibontom a négyzetet: 4x négyzet mínusz 20x plusz 25, plusz 2x mínusz 5. Összevonva: 4x négyzet mínusz 18x plusz 20.',
        show: [lev('(g ∘ f)(x)', `${N('(2x − 5)')} + (2x − 5)`, 'négyzetre emelés', LILA), lev('', `4${N('x')} − 20x + 25 + 2x − 5`, 'összevonás', LILA), lev('', `4${N('x')} − 18x + 20`, null, LILA)] },
      { say: 'Ellenőrzés az a) résszel: x helyére 2-t írok. 8 plusz 4 mínusz 5 az 7, és 16 mínusz 36 plusz 20 az 0. Stimmel.', show: ELL('x = 2:   8 + 4 − 5 = 7 ✓      16 − 36 + 20 = 0 ✓') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: c)', steps: [
      { say: 'A c) részben az f kör g képletét tesszük egyenlővé 7-tel: 2x négyzet plusz 2x mínusz 5 egyenlő 7. Kivonok 7-et: 2x négyzet plusz 2x mínusz 12 egyenlő 0.', show: [lev(`2${N('x')} + 2x − 5`, '7', '− 7'), lev(`2${N('x')} + 2x − 12`, '0', ': 2')] },
      { say: 'Osztok 2-vel: x négyzet plusz x mínusz 6 egyenlő 0.', show: lev(`${N('x')} + x − 6`, '0', 'megoldóképlet') },
      { say: 'Megoldóképlet: mínusz 1 plusz-mínusz gyök alatt 1 plusz 24, per 2. A gyök alatt 25, a gyöke 5.', show: [lev(XI('1,2'), tort('−1 ± √(1 + 24)', '2')), lev(XI('1,2'), tort('−1 ± 5', '2'))] },
      { say: 'Az egyik gyök 4 per 2, vagyis 2, a másik mínusz 6 per 2, vagyis mínusz 3.', show: [lev(XI(1), '2'), lev(XI(2), '−3')] },
      { say: 'Ellenőrzés: g mínusz 3 egyenlő 9 mínusz 3, az 6, és f 6 egyenlő 7. A 2-t már az a) részben ellenőriztük.', show: [valasz('x = 2   vagy   x = −3'), ELL('g(−3) = 6,  f(6) = 7 ✓')] },
      { say: 'A tipikus hiba: f kör g-nél az f-et alkalmazni először. A kör jel után álló, belső függvény hat először!', show: jegyzet('(f ∘ g)(x) = f(g(x)): a g hat először!') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Inverz a grafikonról', steps: [
      { say: 'A harmadik 2021 májusából, 4 pontért. Az ábrán a mínusz 2-től 3-ig értelmezett, szigorúan monoton, folytonos f függvény grafikonja látható. Add meg az inverz értelmezési tartományát, értékkészletét, zérushelyét, és jellemezd a monotonitását! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [GR('g7', GR7, 'a feladatlap grafikonja: szigorúan növekvő görbe a (−2; −2) és a (3; 5) pont között', 540),
          feladat(3, 2, '2021. május · emelt, II. rész, 7. c)', 4, 'Az ábrán a [–2; 3] intervallumon értelmezett szigorúan monoton, folytonos f függvény grafikonja látható.\nc) Adja meg az f <b>inverzfüggvényének</b> értelmezési tartományát, értékkészletét, zérushelyét, és jellemezze az inverzfüggvényt monotonitás szempontjából!'),
          SZUNET().show] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Az ötlet: az inverznél minden helyet cserél. Az értelmezési tartomány és az értékkészlet, és a pontok koordinátái is.',
        show: [GR('h7', GR7, 'az f grafikonja, tükrözve az y = x egyenesre', 540), kiemelt('amber', 'Ötlet', `${DI} = R<sub>f</sub>,   ${RI} = D<sub>f</sub>,   (a; b) ⟶ (b; a)`)] },
      { say: 'Az f értékkészletét az y tengelyről olvassuk le: mínusz 2-től 5-ig. Ez lesz az inverz értelmezési tartománya.', show: sor('blue', '1', `R<sub>f</sub> = [−2; 5]   ⟶   ${DI} = [−2; 5]`) },
      { say: 'Az inverz értékkészlete az f értelmezési tartománya: mínusz 2-től 3-ig.', show: sor('purple', '2', `${RI} = D<sub>f</sub> = [−2; 3]`) },
      { say: 'Az inverz zérushelye az az x, amelyhez az inverz nullát rendel. Az f a 0-hoz 1-et rendel, így az inverz az 1-hez rendel nullát. A zérushely az 1.', show: [cs('h7', { mutat: ['yx', 'n', 'ni'] }), sor('green', '3', `f(0) = 1   ⟶   ${INV}(1) = 0:   zérushely: 1`)] },
      { say: 'Az f szigorúan nő, és a tükörkép is: az inverz is szigorúan monoton növekvő.', show: [cs('h7', { mutat: ['fi', 'bi'] }), sor('amber', '4', 'f szigorúan nő  ⟶  f<sup>−1</sup> is szigorúan monoton növekvő')] },
      { say: 'Az eredmény egy sorban.', show: valasz(`${DI} = [−2; 5],   ${RI} = [−2; 3],   zérushely: 1,   szig. mon. növekvő`) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. pontozás', steps: [
      { say: 'A pontozás: mind a négy adat 1-1 pont.', show: pontok('[−2; 5]: 1;   [−2; 3]: 1;   zérushely 1: 1;   szigorúan növekvő: 1 pont') },
      { say: 'A tipikus hiba: zérushelynek az f zérushelyét adják meg. Az inverz zérushelye az f grafikonjának y tengelyes metszéspontjából jön!', show: jegyzet('az inverz zérushelye = f(0), nem az f zérushelye!') },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Összetett függvény értelmezési tartománya', steps: [
      KARTYA('A negyedik egy gyakorló feladat. f x egyenlő gyök alatt x plusz 3, g x egyenlő 1 per x mínusz 1. Add meg a két összetett függvény képletét és legbővebb értelmezési tartományát!', 4, 2, GY, null,
        `Legyen  f(x) = √(x + 3)  és  g(x) = ${tort('1', 'x − 1')}.\nAdd meg az f(g(x)) és a g(f(x)) összetett függvény hozzárendelési szabályát és legbővebb értelmezési tartományát!`),
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: f(g(x))', steps: [
      { say: 'Az f g x: gyök alatt 1 per x mínusz 1, plusz 3. A belső kikötés: a nevező nem nulla, vagyis x nem 1.', show: sor('blue', '≠', `f(g(x)) = √(${tort('1', 'x − 1')} + 3)      <b>belső kikötés:</b>  x ≠ 1`) },
      { say: 'A külső kikötés: a gyök alatt nemnegatív szám áll. Közös nevezőre hozok: 1 plusz 3-szor x mínusz 1, per x mínusz 1. Összevonva: 3x mínusz 2, per x mínusz 1, legalább 0.',
        show: [rel(`${tort('1', 'x − 1')} + 3`, '≥', '0', 'közös nevező'), rel(tort('1 + 3(x − 1)', 'x − 1'), '≥', '0', 'összevonás'), rel(tort('3x − 2', 'x − 1'), '≥', '0')] },
      { say: 'Hol vált előjelet a 3x mínusz 2, per x mínusz 1 tört? A számláló: 3x mínusz 2 egyenlő 0. Hozzáadok 2-t, osztok 3-mal: x egyenlő kétharmad.', show: [lev('3x − 2', '0', '+ 2', UJL), lev('3x', '2', ': 3', LILA), lev('x', tort('2', '3'), 'a számláló zérushelye', LILA)] },
      { say: 'A nevező: x mínusz 1 egyenlő 0, vagyis x egyenlő 1.', show: [lev('x − 1', '0', '+ 1', LILA), lev('x', '1', 'a nevező zérushelye', LILA)] },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: f(g(x)) – előjelvizsgálat', steps: [
      { say: 'Előjeltáblázat: kétharmad előtt mindkettő negatív, a tört pozitív. Kétharmad és 1 között a számláló pozitív, a nevező negatív, a tört negatív. Az 1 után mindkettő pozitív, a tört is.',
        show: [fej(['', `x &lt; ${tort('2', '3')}`, `${tort('2', '3')} &lt; x &lt; 1`, '1 &lt; x'], '1.2fr 1fr 1fr 1fr'), tabla(['3x − 2', '−', '+', '+'], '1.2fr 1fr 1fr 1fr'), tabla(['x − 1', '−', '−', '+'], '1.2fr 1fr 1fr 1fr'), tabla(['a tört', '+', '−', '+'], '1.2fr 1fr 1fr 1fr')] },
      { say: 'A tört akkor nemnegatív, ha a számláló és a nevező azonos előjelű, vagy a számláló nulla: x legfeljebb kétharmad, vagy x nagyobb 1-nél.', show: valasz(`D<sub>f∘g</sub> = ]−∞; ${tort('2', '3')}] ∪ ]1; ∞[`) },
      { say: 'Ellenőrzés: x egyenlő 0,7-nél 1 per mínusz 0,3, plusz 3 negatív, nincs gyök: jó, hogy kimaradt.', show: ELL(`x = 0,7:  ${tort('1', '−0,3')} + 3 ≈ −0,33 &lt; 0 ✗`) },
      { say: 'A tipikus hiba: a törtes egyenlőtlenséget a nevezővel beszorozva megoldani. A nevező előjele nem ismert, ezért előjelvizsgálat kell!', show: jegyzet('Törtes egyenlőtlenség: előjelvizsgálat, nem beszorzás!') },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: g(f(x))', steps: [
      { say: 'A fordított sorrend, a g f x: 1 per gyök alatt x plusz 3, mínusz 1.', show: sor('blue', '•', `g(f(x)) = ${tort('1', '√(x + 3) − 1')}`) },
      { say: 'A belső kikötés: a gyök alatt x plusz 3 legalább 0. Kivonok 3-at: x legalább mínusz 3.', show: [rel('x + 3', '≥', '0', '− 3      (belső kikötés)'), rel('x', '≥', '−3')] },
      { say: 'A külső kikötés: a nevező, gyök alatt x plusz 3, mínusz 1, nem lehet 0. Hozzáadok 1-et: a gyök nem lehet 1.', show: [rel('√(x + 3) − 1', '≠', '0', '+ 1      (külső kikötés)', UJL), rel('√(x + 3)', '≠', '1', 'négyzetre emelés', LILA)] },
      { say: 'Négyzetre emelek: x plusz 3 nem lehet 1. Kivonok 3-at: x nem lehet mínusz 2.', show: [rel('x + 3', '≠', '1', '− 3', LILA), rel('x', '≠', '−2', null, LILA)] },
      { say: 'Az értelmezési tartomány: mínusz 3-tól végtelenig, a mínusz 2 nélkül.', show: valasz('D<sub>g∘f</sub> = [−3; −2[ ∪ ]−2; ∞[') },
      { say: 'Ellenőrzés: x egyenlő mínusz 2-nél a nevező gyök 1 mínusz 1, az nulla: tényleg ki kell zárni.', show: ELL('x = −2:   √1 − 1 = 0 ✗') },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Törtlineáris függvény inverze', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. f x egyenlő 4x mínusz 6, per x mínusz 1. Igazold, hogy kölcsönösen egyértelmű, add meg az inverzét, és a két grafikon közös pontjait!', 5, 2, GY, null,
        `Adott az  f: ℝ \\ {1} → ℝ,  f(x) = ${tort('4x − 6', 'x − 1')}  függvény.\na) Igazold, hogy f kölcsönösen egyértelmű, és add meg az értékkészletét!\nb) Add meg az f<sup>−1</sup> hozzárendelési szabályát, értelmezési tartományát és értékkészletét!\nc) Add meg az f és az f<sup>−1</sup> grafikonjának közös pontjait!`),
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: a)', steps: [
      { say: 'Az ötlet: oldjuk meg az f x egyenlő y egyenletet x-re. Ha minden y-hoz legfeljebb egy x jön ki, a függvény kölcsönösen egyértelmű.', show: kiemelt('amber', 'Ötlet', 'f(x) = y megoldása x-re:  legfeljebb egy megoldás  ⟹  kölcsönösen egyértelmű') },
      { say: 'y egyenlő 4x mínusz 6, per x mínusz 1. Szorzok x mínusz 1-gyel, és felbontom a zárójelet: xy mínusz y egyenlő 4x mínusz 6.', show: [lev('y', tort('4x − 6', 'x − 1'), '· (x − 1)      (x ≠ 1)'), lev('y(x − 1)', '4x − 6', 'zárójelbontás'), lev('xy − y', '4x − 6', '− 4x,  + y')] },
      { say: 'Az x-es tagokat egy oldalra viszem: xy mínusz 4x egyenlő y mínusz 6. Kiemelem az x-et: x-szer y mínusz 4 egyenlő y mínusz 6.', show: [lev('xy − 4x', 'y − 6', 'x kiemelése'), lev('x(y − 4)', 'y − 6')] },
      { say: 'Ha y egyenlő 4, akkor 0 egyenlő mínusz 2 jön ki, ez lehetetlen: a 4-hez nincs x.', show: lev('0', '−2', 'ha y = 4:  ellentmondás', { uj: true, tone: 'red' }) },
      { say: 'Ha y nem 4, akkor osztok y mínusz 4-gyel: pontosan egy megoldás van, x egyenlő y mínusz 6, per y mínusz 4. Ez soha nem 1, mert a számláló és a nevező különböző.', show: lev('x', tort('y − 6', 'y − 4'), 'ha y ≠ 4   (y − 6 ≠ y − 4, ezért x ≠ 1)', { uj: true, tone: 'green' }) },
      { say: 'Tehát a függvény kölcsönösen egyértelmű, és az értékkészlete a valós számok a 4 nélkül.', show: valasz('kölcsönösen egyértelmű,   R<sub>f</sub> = ℝ \\ {4}') },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: b)', steps: [
      { say: 'Az x-et már kifejeztük: y mínusz 6, per y mínusz 4. Megcserélem a két betűt: y egyenlő x mínusz 6, per x mínusz 4. Ez az inverz képlete.', show: [lev('x', tort('y − 6', 'y − 4'), 'x ⟷ y csere'), lev('y', tort('x − 6', 'x − 4'))] },
      { say: 'Az inverz értelmezési tartománya az f értékkészlete: a valós számok a 4 nélkül. Az értékkészlete az f értelmezési tartománya: a valós számok az 1 nélkül.', show: [sor('blue', '⟷', `${DI} = R<sub>f</sub>,      ${RI} = D<sub>f</sub>`), valasz(`${INV}(x) = ${tort('x − 6', 'x − 4')},   ${DI} = ℝ \\ {4},   ${RI} = ℝ \\ {1}`)] },
      { say: 'Ellenőrzés: az inverz a 0-hoz 6 per 4-et, vagyis 1,5-öt rendel. Az f 1,5-ben: 6 mínusz 6 az 0, tehát 0. Visszakaptuk.', show: ELL(`${INV}(0) = ${tort('−6', '−4')} = 1,5;      f(1,5) = ${tort('6 − 6', '0,5')} = 0 ✓`) },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: c)', steps: [
      { say: 'A c) részben vigyázz! Az f két ágból áll, a teljes értelmezési tartományán nem monoton. Ezért nem elég az f x egyenlő x egyenlet: az f x egyenlő f inverz x egyenletet oldjuk meg.', show: sor('red', '!', `f nem monoton az egész ℝ \\ {1}-en  ⟶  az f(x) = ${INV}(x) egyenlet kell`) },
      { say: 'Felírom az egyenletet, x nem 1 és nem 4. Szorzok mindkét nevezővel: 4x mínusz 6, szorozva x mínusz 4-gyel, egyenlő x mínusz 6, szorozva x mínusz 1-gyel.',
        show: [lev(tort('4x − 6', 'x − 1'), tort('x − 6', 'x − 4'), '· (x − 1)(x − 4)      (x ≠ 1,  x ≠ 4)'), lev('(4x − 6)(x − 4)', '(x − 6)(x − 1)', 'zárójelbontás')] },
      { say: 'Felbontom a zárójeleket. Bal oldalon 4x négyzet mínusz 16x mínusz 6x plusz 24, jobb oldalon x négyzet mínusz x mínusz 6x plusz 6. Összevonok: 4x négyzet mínusz 22x plusz 24 egyenlő x négyzet mínusz 7x plusz 6.',
        show: [lev(`4${N('x')} − 16x − 6x + 24`, `${N('x')} − x − 6x + 6`, 'összevonás'), lev(`4${N('x')} − 22x + 24`, `${N('x')} − 7x + 6`, `− ${N('x')},  + 7x,  − 6`)] },
      { say: 'Mindent a bal oldalra viszek: 3x négyzet mínusz 15x plusz 18 egyenlő 0. Osztok 3-mal: x négyzet mínusz 5x plusz 6 egyenlő 0.', show: [lev(`3${N('x')} − 15x + 18`, '0', ': 3'), lev(`${N('x')} − 5x + 6`, '0')] },
    ] },
    // 18
    { kicker: '5. feladat', title: '5. megoldás: c) – a közös pontok', steps: [
      { say: 'Megoldjuk az x négyzet mínusz 5x plusz 6 egyenlő 0 egyenletet. Megoldóképlet: 5 plusz-mínusz gyök alatt 25 mínusz 24, per 2. A gyök alatt 1, a gyöke is 1.', show: [lev(`${N('x')} − 5x + 6`, '0', 'megoldóképlet'), lev(XI('1,2'), tort('5 ± √(25 − 24)', '2')), lev(XI('1,2'), tort('5 ± 1', '2'))] },
      { say: 'Az egyik gyök 3, a másik 2. Egyik sem 1 vagy 4, mindkettő megfelel a kikötésnek.', show: [lev(XI(1), '3'), lev(XI(2), '2')] },
      { say: 'Ellenőrzés: f 2 egyenlő 2 per 1, az 2, az inverz 2-ben mínusz 4 per mínusz 2, az is 2. f 3 egyenlő 6 per 2, az 3, és az inverz 3-ban mínusz 3 per mínusz 1, az is 3.', show: ELL(`f(2) = 2 = ${INV}(2);      f(3) = 3 = ${INV}(3) ✓`) },
      { say: 'A közös pontok: 2; 2 és 3; 3. Most mindkettő az y egyenlő x egyenesre esett, de ezt nem lehetett előre tudni.', show: valasz('közös pontok:  (2; 2)  és  (3; 3)') },
    ] },
    // 19
    { kicker: '6. feladat', title: 'Szűkített parabola', steps: [
      KARTYA('A hatodik egy gyakorló feladat. f x egyenlő x négyzet mínusz 6x plusz 10, a 3-tól végtelenig tartó intervallumon. Add meg az értékkészletét, az inverzét, és oldd meg az f x egyenlő f inverz x egyenletet!', 6, 3, GY, null,
        `Adott az  f: [3; ∞[ → ℝ,  f(x) = ${N('x')} − 6x + 10  függvény.\na) Add meg f értékkészletét, és indokold, hogy f invertálható!\nb) Add meg az f<sup>−1</sup> hozzárendelési szabályát és értelmezési tartományát!\nc) Oldd meg az  f(x) = f<sup>−1</sup>(x)  egyenletet!`),
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: a)', steps: [
      { say: 'Teljes négyzetté alakítunk. Az x négyzet mínusz 6x az x mínusz 3 a négyzeten, mínusz 9. Hozzáadjuk a 10-et: x mínusz 3 a négyzeten, plusz 1.',
        show: [GR('h6', GR6, 'a parabola jobb ága', 520), lev('f(x)', `${N('x')} − 6x + 10`, 'teljes négyzet'), lev('', `<span style="white-space:nowrap;font-size:.9em">${N('(x − 3)')} − 9 + 10</span>`, 'összevonás'), lev('', `${N('(x − 3)')} + 1`, 'x ≥ 3')] },
      { say: 'A csúcs a 3; 1 pont, és mi pont a csúcstól jobbra eső ágat nézzük.', show: [cs('h6', { mutat: ['f', 'a'] }), sor('blue', '•', 'csúcs: (3; 1),   a jobb oldali ág')] },
      { say: 'Ezen az ágon f szigorúan nő, ezért kölcsönösen egyértelmű, invertálható.', show: sor('purple', '•', 'szigorúan növekvő  ⟹  invertálható') },
      { say: 'Az értékkészlet 1-től végtelenig.', show: valasz('R<sub>f</sub> = [1; ∞[') },
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás: b)', steps: [
      { say: 'Kifejezzük x-et. y egyenlő x mínusz 3 a négyzeten, plusz 1. Kivonok 1-et: y mínusz 1 egyenlő x mínusz 3 a négyzeten.',
        show: [GR('i6', GR6, 'a parabola jobb ága, az y = x egyenes és az inverz', 520), cs('i6', { mutat: ['f', 'a'] }), lev('y', `${N('(x − 3)')} + 1`, '− 1'), lev('y − 1', N('(x − 3)'), '√')] },
      { say: 'Gyököt vonok: gyök alatt y mínusz 1 egyenlő x mínusz 3 abszolút értéke. Mivel x legalább 3, az abszolút érték elhagyható.', show: [lev('√(y − 1)', '|x − 3|', 'x ≥ 3'), lev('√(y − 1)', 'x − 3', '+ 3')] },
      { say: 'Hozzáadok 3-at: x egyenlő 3 plusz gyök alatt y mínusz 1.', show: lev('3 + √(y − 1)', 'x', 'x ⟷ y csere') },
      { say: 'Betűcsere után az inverz 3 plusz gyök alatt x mínusz 1. Értelmezési tartománya az f értékkészlete: 1-től végtelenig. A grafikonja az f tükörképe az y egyenlő x egyenesre.',
        show: [cs('i6', { mutat: ['yx', 'fi', 'ai'] }), valasz(`${INV}(x) = 3 + √(x − 1),   ${DI} = [1; ∞[`)] },
    ] },
    // 22
    { kicker: '6. feladat', title: '6. megoldás: c)', steps: [
      { say: 'A c) részben: f szigorúan nő, ezért minden közös pont az y egyenlő x egyenesen van. Elég az f x egyenlő x egyenletet megoldani.',
        show: [GR('j6', GR6, 'az f és az inverze az y = x egyenesen metszi egymást', 520), cs('j6', { mutat: ['f', 'a', 'yx', 'fi', 'ai'] }), sor('purple', '•', `f szigorúan nő:   f(x) = ${INV}(x)  ⟺  f(x) = x`)] },
      { say: 'x négyzet mínusz 6x plusz 10 egyenlő x. Kivonok x-et: x négyzet mínusz 7x plusz 10 egyenlő 0.', show: [lev(`${N('x')} − 6x + 10`, 'x', '− x'), lev(`${N('x')} − 7x + 10`, '0', 'megoldóképlet')] },
      { say: 'Megoldóképlet: 7 plusz-mínusz gyök alatt 49 mínusz 40, per 2. A gyök alatt 9, a gyöke 3.', show: [lev(XI('1,2'), tort('7 ± √(49 − 40)', '2')), lev(XI('1,2'), tort('7 ± 3', '2'))] },
      { say: 'Az egyik gyök 5, a másik 2. A 2 nincs benne az értelmezési tartományban, kiesik. Marad az 5.', show: [cs('j6', { mutat: ['m'] }), lev(XI(1), '5'), lev(XI(2), '2', 'kiesik, mert x ≥ 3 kell')] },
      { say: 'Ellenőrzés: f 5 egyenlő 4 plusz 1, az 5. Az inverz 5-ben 3 plusz gyök 4, az is 5.', show: [valasz('x = 5'), ELL(`f(5) = ${N('2')} + 1 = 5,   ${INV}(5) = 3 + √4 = 5 ✓`)] },
      { say: 'A tipikus hiba: a 2-t is megtartani. Mindig nézd meg, benne van-e a gyök a szűkített értelmezési tartományban!', show: jegyzet('A szűkített értelmezési tartomány a végén is számít: a 2 kiesik!') },
    ] },
    // 23
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Hány közös pontja van az 5 mínusz x és az inverze grafikonjának? Számoljuk ki az inverzet! y egyenlő 5 mínusz x. Hozzáadok x-et: x plusz y egyenlő 5. Kivonok y-t: x egyenlő 5 mínusz y.',
        show: [GR('fj', GRF, 'az 5 − x egyenes, amely önmaga tükörképe az y = x egyenesre', 460), lev('y', '5 − x', '+ x'), lev('x + y', '5', '− y'), lev('x', '5 − y', 'x ⟷ y csere')] },
      { say: 'Betűcsere után az inverz 5 mínusz x: ugyanaz a függvény! Az egyenes merőleges az y egyenlő x egyenesre, ezért a tükörképe önmaga.', show: [cs('fj', { mutat: ['yx', 'f', 'fi'] }), sor('purple', '•', 'f<sup>−1</sup>(x) = 5 − x = f(x):   a grafikon önmaga tükörképe')] },
      { say: 'A két grafikon teljesen egybeesik: végtelen sok közös pontjuk van. Nem csak a 2,5; 2,5 pont, ahol az y egyenlő x egyenest metszi!', show: valasz('<b>végtelen sok</b> közös pont (a két grafikon egybeesik)') },
      { say: 'Ez a csökkenő függvények csapdája: ott a tükörtengelyen kívül is lehet közös pont.', show: jegyzet('Csökkenő f: az f(x) = x megoldásai mellett más közös pontok is lehetnek!') },
    ] },
    // 24
    { kicker: '7. feladat', title: 'Összetett függvény inverze', steps: [
      KARTYA('A hetedik, az utolsó gyakorló feladat. f x egyenlő 3x mínusz 2, g x egyenlő x a köbön, h az f kör g. Add meg a h képletét, az inverzét kétféleképpen, és számold ki a h inverz 22-t!', 7, 3, GY, null,
        `Legyen  f(x) = 3x − 2  és  g(x) = ${K3('x')}  (x ∈ ℝ), valamint  h = f ∘ g.\na) Add meg h hozzárendelési szabályát!\nb) Add meg h<sup>−1</sup> hozzárendelési szabályát közvetlenül, és a  (f ∘ g)<sup>−1</sup> = g<sup>−1</sup> ∘ f<sup>−1</sup>  összefüggéssel is!\nc) Számítsd ki h<sup>−1</sup>(22) értékét!`),
    ] },
    // 25
    { kicker: '7. feladat', title: '7. megoldás: a) és b)', steps: [
      { say: 'Az a) részben: h x az f g x. Előbb a g, köbre emelünk, aztán az f: 3-szor x a köbön, mínusz 2.', show: [lev('h(x)', `f(g(x)) = f(${K3('x')})`), lev('', `3${K3('x')} − 2`)] },
      { say: 'A b) részben először közvetlenül: y egyenlő 3x a köbön mínusz 2. Hozzáadok 2-t: y plusz 2 egyenlő 3x a köbön.', show: [lev('y', `3${K3('x')} − 2`, '+ 2', UJL), lev('y + 2', `3${K3('x')}`, ': 3', LILA)] },
      { say: 'Osztok 3-mal, aztán köbgyököt vonok. A köbgyök minden valós számra értelmes.', show: [lev(tort('y + 2', '3'), K3('x'), '∛', LILA), lev(`∛(${tort('y + 2', '3')})`, 'x', 'x ⟷ y csere', LILA)] },
      { say: 'Betűcsere után a h inverze: köbgyök alatt x plusz 2, per 3.', show: valasz(`h<sup>−1</sup>(x) = ∛(${tort('x + 2', '3')})`) },
    ] },
    // 26
    { kicker: '7. feladat', title: '7. megoldás: b) szabállyal és c)', steps: [
      { say: 'Most a zokni–cipő szabállyal. Az f inverze x plusz 2 per 3, a g inverze a köbgyök x.', show: sor('green', '•', `${INV}(x) = ${tort('x + 2', '3')},      g<sup>−1</sup>(x) = ∛x`) },
      { say: 'Fordított sorrendben: előbb az f inverz, aztán a g inverz. A köbgyök alá beírom az x plusz 2 per 3-at. Ugyanazt kaptuk!',
        show: [lev('h<sup>−1</sup>(x)', `g<sup>−1</sup>(${INV}(x))`), lev('', `∛(${tort('x + 2', '3')})`)] },
      { say: 'A c) részben az x helyére 22-t írok: 22 plusz 2, per 3. Ez 24 osztva 3-mal, vagyis 8, és a 8 köbgyöke 2.', show: [lev('h<sup>−1</sup>(22)', `∛(${tort('22 + 2', '3')})`, 'összevonás, osztás', UJL), lev('', '∛8', null, LILA), lev('', '2', null, LILA)] },
      { say: 'Tehát a h inverze a 22-höz 2-t rendel. Ellenőrzés: h 2 egyenlő 3-szor 8 mínusz 2, vagyis 22.', show: [valasz('h<sup>−1</sup>(22) = 2'), ELL(`h(2) = 3 · ${K3('2')} − 2 = 22 ✓`)] },
      { say: 'A tipikus hiba: a két inverzet rossz sorrendben fűzni össze. Akkor köbgyök x plusz 2, osztva 3-mal jön ki, az viszont nem a h inverze!', show: jegyzet(`f<sup>−1</sup>(g<sup>−1</sup>(x)) = ${tort('∛x + 2', '3')} ≠ h<sup>−1</sup>(x):  a sorrend fordított!`) },
    ] },
    // 27
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az inverz értelmezési tartománya az eredeti függvény értékkészlete. Sokszor képlet sem kell hozzá.', show: sor('blue', '1', `${DI} = R<sub>f</sub>   –   néha képlet nélkül is megvan`) },
      { say: 'Az összetett függvénynél a kikötéseket az egyszerűsítés előtt írd fel, belső és külső kikötést is.', show: sor('purple', '2', 'f(g(x)):  x ∈ D<sub>g</sub>  és  g(x) ∈ D<sub>f</sub>') },
      { say: 'Az f x egyenlő f inverz x egyenletnél: szigorúan növekvő függvénynél elég az f x egyenlő x. Ha nem monoton, vagy csökkenő, akkor az eredeti egyenletet oldd meg!', show: sor('green', '3', 'növekvő: f(x) = x;   egyébként: f(x) = f<sup>−1</sup>(x)') },
      { say: 'És a végén mindig ellenőrizz: az f az inverz értékénél vissza kell adja a kiinduló számot.', show: sor('amber', '4', `ellenőrzés:  f(${INV}(x)) = x`) },
    ] },
    // 28
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: két emelt érettségi feladatrész, 7 pont, és öt gyakorló feladat! Ha még több kell: a 2023-as emelt érettségi 8. a) részét, az f g x egyenlő g f x egyenletet, a 6.5-ös emelt feladatmegoldó videóban oldottuk meg.', show: jegyzet('2023. május, emelt 8. a): f(g(x)) = g(f(x)) – lásd a 6.5 E feladatmegoldó videót.') },
      { say: 'Jöjjön a házi kihívás: f x egyenlő x négyzet plusz 4x, a mínusz 2-től végtelenig. Add meg az inverzét, az inverz 5-ben felvett értékét, és a két grafikon közös pontjait!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Adott az  f: [−2; ∞[ → ℝ,  f(x) = ${N('x')} + 4x  függvény.\na) Add meg az f<sup>−1</sup> hozzárendelési szabályát és értelmezési tartományát!\nb) Számítsd ki f<sup>−1</sup>(5) értékét!\nc) Add meg f és f<sup>−1</sup> grafikonjának közös pontjait!` } },
      { say: 'Segítség: alakítsd teljes négyzetté! A csúcs abszcisszája éppen a mínusz 2.', show: jegyzet(`Tipp: ${N('x')} + 4x = ${N('(x + 2)')} − 4`) },
      { say: 'Ezzel az összetett és az inverz függvény is a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az összetett és az inverz függvény! 💪') },
    ] },
  ],
};
