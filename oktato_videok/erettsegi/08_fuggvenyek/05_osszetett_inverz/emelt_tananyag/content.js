// Érettségi · 8. Függvények · 8.5 Összetett és inverz függvény (CSAK EMELT SZINT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/05-osszetett-inverz (theory.tsx, examples.tsx)
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a feladatmegoldó videóban vannak.
// Más videóban: 2023. máj. emelt 8. a) (f(g(x)) = g(f(x))) – 6.5 E feladatmegoldó; az exponenciális és a logaritmus mint
// egymás inverze – 8.2 E; a (2x + 1)/(x − 3) értékkészlete – 8.1 E; a grafikon transzformációi – 8.3. Ezekre csak visszautal.
// Ábrák: ../abrak85.js (gépsor, a tükrözés eltolása), ../../grafikon.js (G.koord), ../../01_fuggveny_fogalma/abrak81.js (nyíldiagram).
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak85');
const NY = require('../../01_fuggveny_fogalma/abrak81');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const INV = 'f<sup>−1</sup>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 280, axisY: 215, padL: 230, koz: 62, big, ...o });
const SZ = '#8a94ad';

// ---- 3. dia: gépsor ----
const GEP = K.gepsor([
  { cim: 'f(g(x)):  előbb g, aztán f', be: '2', kozep: '5', ki: '25', gepek: [{ nev: 'g', muv: '+ 3', szin: 'kek' }, { nev: 'f', muv: '( )²', szin: 'lila' }] },
  { cim: 'g(f(x)):  előbb f, aztán g', be: '2', kozep: '4', ki: '7', gepek: [{ nev: 'f', muv: '( )²', szin: 'lila' }, { nev: 'g', muv: '+ 3', szin: 'kek' }] },
], { sz: 1150 });

// ---- 7. dia: vízszintes egyenes próbája ----
const VIZ = G.koord({ from: -3, to: 3, lo: -1, hi: 6, w: 600, h: 620, sz: 480,
  gorbek: [{ k: 'f', f: (x) => x * x, szin: 'kek', nev: 'y = x²', nevX: -1.6 }, { k: 'r', f: (x) => x * x, from: 0, szin: 'zold', w: 9 }],
  vonalak: [{ k: 'h', x1: -3, y1: 4, x2: 3, y2: 4, szin: 'piros' }],
  pontok: [{ k: 'a', x: -2, y: 4, szin: 'piros', cimke: '(−2; 4)', bal: true }, { k: 'b', x: 2, y: 4, szin: 'piros', cimke: '(2; 4)' }] });

// ---- 8. dia: nyíldiagram oda-vissza ----
const NYIL = NY.nyil({ A: ['1', '2', '3', '7'], B: ['4', '7', '10', '22'], cimA: 'betű', cimB: 'kód',
  nyilak: [[0, 0], [1, 1], [2, 2], [3, 3], [0, 0, 'lila', 'v'], [1, 1, 'lila', 'v'], [2, 2, 'lila', 'v'], [3, 3, 'lila', 'v']], sz: 540 });

// ---- 11. dia: tükrözés az y = x egyenesre ----
const OT = { from: -4, to: 5, lo: -4, hi: 5, w: 700, h: 690, sz: 560 };
const PP = [[0, 1], [1, 3], [-2, -3]];
const TUK = G.koord({ ...OT,
  gorbek: [{ k: 'f', f: (x) => 2 * x + 1, szin: 'kek', nev: 'f', nevX: 1.6 }, { k: 'yx', f: (x) => x, szin: 'sarga', szag: true, nev: 'y = x', nevX: 3.4 },
    { k: 'fi', f: (x) => (x - 1) / 2, szin: 'lila', nev: 'f⁻¹', nevX: 3.9 }],
  vonalak: PP.map(([a, b], i) => ({ k: 's' + i, x1: a, y1: b, x2: b, y2: a, szin: SZ })),
  pontok: [
    ...PP.map(([a, b], i) => ({ k: 'p' + i, x: a, y: b, szin: 'kek', cimke: `(${a}; ${b})`.replace(/-/g, '−'), bal: i === 1, fent: i !== 2 })),
    ...PP.map(([a, b], i) => ({ k: 'm' + i, x: a, y: b, szin: 'lila' })),
    ...PP.map(([a, b], i) => ({ k: 'q' + i, x: b, y: a, szin: 'lila', cimke: `(${b}; ${a})`.replace(/-/g, '−'), fent: i === 2 })),
    { k: 'fx', x: -1, y: -1, szin: 'zold', cimke: '(−1; −1)', fent: false }] });
const MOZ = (i) => ({ ['m' + i]: K.tukor(OT, PP[i][0], PP[i][1]) });

// ---- 12. dia: szűkítés – x² és √x ----
const OS = { from: -3, to: 5, lo: -3, hi: 5, w: 660, h: 650, sz: 540 };
const SZUK = G.koord({ ...OS,
  gorbek: [{ k: 'bal', f: (x) => x * x, to: 0, szin: SZ, szag: true }, { k: 'jobb', f: (x) => x * x, from: 0, szin: 'kek', nev: 'x²', nevX: 2.2 },
    { k: 'yx', f: (x) => x, szin: 'sarga', szag: true, nev: 'y = x', nevX: 3.9 },
    { k: 'gy', f: (x) => Math.sqrt(x), from: 0, szin: 'lila', nev: '√x', nevX: 4.2 },
    { k: 'ng', f: (x) => -Math.sqrt(x), from: 0, szin: 'piros', szag: true, nev: '−√x', nevX: 4.2 }],
  pontok: [{ k: 'p', x: 2, y: 4, szin: 'kek', cimke: '(2; 4)', bal: true }, { k: 'm', x: 2, y: 4, szin: 'lila' }, { k: 'q', x: 4, y: 2, szin: 'lila', cimke: '(4; 2)', fent: false }] });

module.exports = {
  id: 'erettsegi_8_5_emelt_osszetett_inverz',
  course: 'Érettségi · Emelt szint · 8. Függvények',
  lesson: 'Összetett és inverz függvény – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű videó az összetett és az inverz függvényről szól. Ez a témakör csak emelt szinten szerepel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy titkosírásban minden betű helyett egy számot írunk: a betű ábécébeli sorszámát megszorozzuk 3-mal, és hozzáadunk 1-et. Az A sorszáma 1, a kódja 4. Melyik betű kódja a 22?',
      show: [{ t: 'iras', text: 'kód = 3 · sorszám + 1', at: 0.3 }, { t: 'iras', text: 'A ⟶ 4,   ? ⟶ 22', at: 0.65 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'Gondolkozz rajta! A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: összetett függvény és a sorrend, az összetett függvény értelmezési tartománya, az inverz függvény képlete, és a grafikonja.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Összetett függvény, sorrend', szo: 'sorrend' },
        { html: 'Értelmezési tartomány', szo: 'értelmezési' },
        { html: 'Az inverz képlete', szo: 'képlete' },
        { html: 'Tükrözés az y = x egyenesre', szo: 'grafikonja' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 8. Függvények · 8.5', title: 'Összetett és inverz függvény', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek az érettségin?', steps: [
      { say: 'Az összetett és az inverz függvény 2024 óta csak emelt szinten szerepel. Önálló feladatrészként is jön, és a logaritmusos, trigonometrikus egyenletek mögött is ott van.', show: kiemelt('purple', 'Csak emelt szint', 'önálló feladatrész az I. és a II. részben is') },
      { say: 'Kérik az összetett függvény képletét és értelmezési tartományát.', show: sor('blue', '1', 'f(g(x)) képlete és értelmezési tartománya') },
      { say: 'Kérdezik, invertálható-e egy függvény, és ha nem, hogyan szűkítsük az értelmezési tartományát.', show: sor('purple', '2', 'invertálható-e?   ha nem: szűkítés') },
      { say: 'Kérik az inverz képletét, értelmezési tartományát és értékkészletét, vagy csak az inverz értelmezési tartományát, képlet nélkül.', show: sor('green', '3', `${INV} képlete,  D<sub>f<sup>−1</sup></sub>,  R<sub>f<sup>−1</sup></sub>   (néha képlet nélkül!)`) },
      { say: 'És grafikonról: rajzold be az inverz grafikonját, vagy jellemezd az inverzet.', show: sor('amber', '4', 'grafikon: tükrözés az y = x egyenesre') },
    ] },
    // 3
    { kicker: 'Összetett függvény', title: 'Két gép egymás után', steps: [
      { say: 'Képzelj el két gépet egymás után! A g gép a beérkező számhoz 3-at ad, az f gép négyzetre emeli. Az első gép kimenete a második gép bemenete.',
        show: telj(A.abra('gs', GEP, 'két függvénygép egymás után, kétféle sorrendben')) },
      { say: 'Az első sorban a 2 először a g gépbe megy.', show: cs('gs', { mozgat: { b0: K.BE } }) },
      { say: 'Kijön az 5, és továbbmegy az f gépbe.', show: cs('gs', { mozgat: { k0: K.KI1 } }) },
      { say: 'Az f négyzetre emeli: 25. Ez az f g 2.', show: [cs('gs', { mozgat: { k0: K.BE2 } }), cs('gs', { mozgat: { v0: K.KI2 }, delay: 1.1 })] },
      { say: 'Most cseréljük meg a sorrendet! A 2 először az f gépbe megy: 4 lesz belőle.', show: [cs('gs', { mozgat: { b1: K.BE } }), cs('gs', { mozgat: { k1: K.KI1 }, delay: 1.1 })] },
      { say: 'Aztán a g hozzáad 3-at: 7. Ez a g f 2. Ugyanaz a két gép, más sorrend, más eredmény!', show: [cs('gs', { mozgat: { k1: K.BE2 } }), cs('gs', { mozgat: { v1: K.KI2 }, delay: 1.1 })] },
      { say: 'Az f kör g jelölés is ezt jelenti: f g x. Belül van a g, ez hat először, ez a belső függvény. Az f a külső függvény.',
        show: kiemelt('purple', 'Összetett függvény', '(f ∘ g)(x) = f(g(x))      <b>g</b>: belső (hat először),   <b>f</b>: külső') },
    ] },
    // 4
    { kicker: 'Összetett függvény', title: 'Az összetett függvény képlete', steps: [
      { say: 'Most képlettel! Legyen f x egyenlő x négyzet plusz 1, és g x egyenlő 3x mínusz 2.', show: sor('blue', '❓', `f(x) = ${N('x')} + 1,      g(x) = 3x − 2`) },
      { say: 'f g x: az f képletében az x helyére zárójelben beírjuk a teljes g x-et: 3x mínusz 2 a négyzeten, plusz 1. Kibontom a négyzetet: 9x négyzet mínusz 12x plusz 4, plusz 1. Összevonva: 9x négyzet mínusz 12x plusz 5.', show: [lev('f(g(x))', `${N('(3x − 2)')} + 1`, 'négyzetre emelés'), lev('', `9${N('x')} − 12x + 4 + 1`, 'összevonás'), lev('', `9${N('x')} − 12x + 5`)] },
      { say: 'g f x: most a g képletébe írjuk az f x-et: 3-szor x négyzet plusz 1, mínusz 2. Felbontom a zárójelet: 3x négyzet plusz 3, mínusz 2. Összevonva: 3x négyzet plusz 1.', show: [lev('g(f(x))', `3(${N('x')} + 1) − 2`, 'zárójelbontás', { uj: true, tone: 'purple' }), lev('', `3${N('x')} + 3 − 2`, 'összevonás', { tone: 'purple' }), lev('', `3${N('x')} + 1`, null, { tone: 'purple' })] },
      { say: 'A két képlet különböző: a sorrend általában nem cserélhető fel.', show: valasz(`f(g(x)) ≠ g(f(x))`) },
      { say: 'Ellenőrizd egy számmal! x egyenlő 1-nél g 1 az 1, f 1 a 2. A képletből: 9 mínusz 12 plusz 5, az is 2.', show: ELL('g(1) = 1,  f(1) = 2;      9 − 12 + 5 = 2 ✓') },
      { say: 'Volt olyan érettségi feladat, amelyben azt kellett megoldani, mikor egyenlő f g x és g f x. Ezt a 6.5-ös emelt feladatmegoldó videóban oldottuk meg.', show: jegyzet('2023. május, emelt 8. a): f(g(x)) = g(f(x)) – lásd a 6.5 E feladatmegoldó videót.') },
    ] },
    // 5
    { kicker: 'Értelmezési tartomány', title: 'Az összetett függvény értelmezési tartománya', steps: [
      { say: 'Mikor értelmes az f g x? Két feltétel kell. Először a g x-nek léteznie kell: x a g értelmezési tartományában van.', show: sor('blue', '1', '<b>belső:</b>  x ∈ D<sub>g</sub>      (g(x) kiszámítható)') },
      { say: 'Másodszor a köztes eredmény, a g x, jó bemenet legyen az f-nek.', show: sor('purple', '2', '<b>külső:</b>  g(x) ∈ D<sub>f</sub>      (az f elfogadja)') },
    ] },
    // 6
    { kicker: 'Értelmezési tartomány', title: 'Példa: két sorrend, két tartomány', steps: [
      { say: 'Példa: f x egyenlő gyök x, g x egyenlő 4 mínusz x négyzet. f g x egyenlő gyök alatt 4 mínusz x négyzet.', show: sor('blue', '•', `f(x) = √x,   g(x) = 4 − ${N('x')}:      f(g(x)) = √(4 − ${N('x')})`) },
      { say: 'A gyök alatt nem állhat negatív szám: 4 mínusz x négyzet legalább 0. Hozzáadok x négyzetet: 4 legalább x négyzet. Gyököt vonok: 2 legalább x abszolút értéke. Vagyis x mínusz 2 és 2 között van.', show: [rel(`4 − ${N('x')}`, '≥', '0', `+ ${N('x')}`), rel('4', '≥', N('x'), '√'), rel('2', '≥', '|x|', '−2 ≤ x ≤ 2,   D<sub>f∘g</sub> = [−2; 2]')] },
      { say: 'És a fordított sorrend: g f x egyenlő 4 mínusz gyök x a négyzeten. Ez egyszerűsítve 4 mínusz x. Ez minden valós számra értelmesnek látszik!', show: [lev('g(f(x))', `4 − ${N('(√x)')}`, null, { uj: true, tone: 'red' }), lev('', '4 − x', 'D = ℝ ?', { tone: 'red' })] },
      { say: 'De nem az! A belső függvény, a gyök x, csak nemnegatív x-re létezik. Az értelmezési tartomány a 0-tól végtelenig tart.', show: valasz('D<sub>g∘f</sub> = [0; ∞[,   nem ℝ!') },
      { say: 'A szabály: a kikötéseket mindig az egyszerűsítés előtt írd fel, az eredeti láncból!', show: jegyzet('Soha ne az egyszerűsített képletből olvasd le az értelmezési tartományt!') },
    ] },
    // 7
    { kicker: 'Értelmezési tartomány', title: 'Példa: gyök a nevezőben', steps: [
      { say: 'Egy nehezebb példa: f x egyenlő 1 per x mínusz 2, g x egyenlő gyök alatt x plusz 1. Az f g x egyenlő 1 per gyök alatt x plusz 1, mínusz 2.',
        show: [sor('blue', '❓', `f(x) = ${tort('1', 'x − 2')},   g(x) = √(x + 1)   ⟶   f(g(x)) = ${tort('1', '√(x + 1) − 2')}`)] },
      { say: 'A belső kikötés: a gyök miatt x plusz 1 legalább 0. Kivonok 1-et: x legalább mínusz 1.', show: [rel('x + 1', '≥', '0', '− 1      (belső kikötés)'), rel('x', '≥', '−1')] },
      { say: 'A külső kikötés: az f-be nem mehet be a 2. Tehát a gyök alatt x plusz 1 nem lehet 2. Négyzetre emelek: x plusz 1 nem lehet 4. Kivonok 1-et: x nem lehet 3.', show: [rel('√(x + 1)', '≠', '2', 'négyzetre emelés      (külső kikötés)', { uj: true }), rel('x + 1', '≠', '4', '− 1'), rel('x', '≠', '3')] },
    ] },
    // 8
    { kicker: 'Értelmezési tartomány', title: 'Példa: gyök a nevezőben – a közös rész', steps: [
      { say: 'Ábrázoljuk számegyenesen! A belső kikötés miatt x legalább mínusz 1: a mínusz 1 benne van, teli karika.', show: [sor('blue', '•', 'x ≥ −1      és      x ≠ 3'), VONAL('a', -2, 5, [-1, 3]), { t: 'do', id: 'a', szakasz: [{ a: -1, b: null, za: true, tone: 'blue', szint: 1, nev: 'belső' }], delay: 1.5 }] },
      { say: 'A külső kikötés miatt a 3-at kivesszük. Az értelmezési tartomány: mínusz 1-től végtelenig, a 3 nélkül.', show: [{ t: 'do', id: 'a', seged: [-1, 3], szakasz: [{ a: -1, b: 3, za: true, zb: false, tone: 'green', szint: 0 }, { a: 3, b: null, za: false, tone: 'green', szint: 0 }] },
        valasz('D<sub>f∘g</sub> = [−1; 3[ ∪ ]3; ∞[')] },
      { say: 'Ellenőrzés: x egyenlő 3-nál a nevező gyök 4 mínusz 2, az 0: tényleg nincs értelme. x egyenlő 0-nál 1 per mínusz 1, az értelmes.', show: ELL('x = 3: √4 − 2 = 0 ✗      x = 0: 1 / (1 − 2) = −1 ✓') },
    ] },
    // 9
    { kicker: 'Invertálhatóság', title: 'Kölcsönösen egyértelmű függvény', steps: [
      { say: 'Most jön az inverz! Visszafelé csak akkor tudunk egyértelműen lépni, ha különböző x-ekhez különböző értékek tartoznak. Az ilyen függvény kölcsönösen egyértelmű.',
        show: [GR('v', VIZ, 'az x négyzet parabola és az y = 4 egyenes', 480), kiemelt('purple', 'Kölcsönösen egyértelmű', `x<sub>1</sub> ≠ x<sub>2</sub>  ⟹  f(x<sub>1</sub>) ≠ f(x<sub>2</sub>)`)] },
      { say: 'Az x négyzet nem ilyen: a mínusz 2 és a 2 négyzete is 4. A 4-ből visszafelé két szám is jönne.', show: [cs('v', { mutat: ['f', 'h', 'a+b'] }), sor('red', '✗', `(−2)² = 2² = 4   ⟶   a 4-ből vissza: −2 vagy 2?`)] },
      { say: 'Ez a vízszintes egyenes próbája: ha van olyan vízszintes egyenes, amely két pontban metszi a grafikont, akkor a függvény nem invertálható.',
        show: sor('blue', '1', '<b>vízszintes egyenes próbája:</b>  minden y = c legfeljebb 1 pontban metsz  ⟺  invertálható') },
      { say: 'Ne keverd a függőleges egyenessel! A függőleges próba azt dönti el, hogy függvény-e. A vízszintes azt, hogy invertálható-e.', show: jegyzet('függőleges egyenes: függvény-e?      vízszintes egyenes: invertálható-e?') },
      { say: 'A szigorúan monoton függvény mindig kölcsönösen egyértelmű. Az x négyzet a 0-tól jobbra szigorúan nő: ha csak ott nézzük, már invertálható. Ez a szűkítés, mindjárt visszatérünk rá.',
        show: [cs('v', { mutat: ['r'] }), sor('green', '2', 'szigorúan monoton  ⟹  invertálható;      x² csak x ≥ 0-n')] },
    ] },
    // 10
    { kicker: 'Inverz függvény', title: 'Az inverz függvény', steps: [
      { say: 'Az inverz függvény megfordítja a nyilakat. A titkosírás függvénye az 1-hez 4-et, a 2-höz 7-et rendel.',
        show: [GR('n', NYIL, 'nyíldiagram: a betű sorszámához a kód, és visszafelé', 540), cs('n', { mutat: ['n0', 'n1', 'n2', 'n3'] })] },
      { say: 'Az inverz visszafelé megy: a kódhoz a sorszámot rendeli.', show: [cs('n', { rejt: ['n0', 'n1', 'n2', 'n3'], mutat: ['n4', 'n5', 'n6', 'n7'] }), kiemelt('purple', 'Inverz', `${INV}(y) = x   ⟺   f(x) = y`)] },
      { say: 'Az értelmezési tartomány és az értékkészlet helyet cserél: amit az f kiad, azt kapja az inverz bemenetként.', show: sor('blue', '1', `D<sub>f<sup>−1</sup></sub> = R<sub>f</sub>,      R<sub>f<sup>−1</sup></sub> = D<sub>f</sub>`) },
      { say: 'Oda és vissza: az f után az inverz visszaadja az eredeti számot.', show: sor('green', '2', `${INV}(f(x)) = x,      f(${INV}(x)) = x`) },
      { say: 'Vigyázz: a mínusz egyes kitevő itt nem reciprokot jelent! Az f inverz nem 1 per f.', show: jegyzet(`${INV}(x) ≠ ${tort('1', 'f(x)')}   –   a −1 itt inverzet jelöl, nem reciprokot!`) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: visszafejtés', steps: [
      { say: 'És itt a videó eleji kérdés! A kódolás két lépés: először szorzunk 3-mal, aztán hozzáadunk 1-et.', show: sor('blue', '1', 'oda:   sorszám   ⟶  · 3  ⟶  + 1   ⟶   kód') },
      { say: 'Visszafelé fordított sorrendben és fordított műveletekkel: először levonunk 1-et, aztán osztunk 3-mal.', show: sor('purple', '2', 'vissza:   kód   ⟶  − 1  ⟶  : 3   ⟶   sorszám') },
      { say: '22 mínusz 1 az 21, osztva 3-mal 7. Az ábécé hetedik betűje a G.', show: valasz('(22 − 1) : 3 = 7   ⟶   <b>G</b>') },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A titkosírás képlettel', steps: [
      { say: 'Képlettel: y egyenlő 3x plusz 1. Kivonok 1-et: y mínusz 1 egyenlő 3x. Osztok 3-mal: x egyenlő y mínusz 1, per 3.', show: [lev('y', '3x + 1', '− 1'), lev('y − 1', '3x', ': 3'), lev(tort('y − 1', '3'), 'x')] },
      { say: 'Megcserélem a két betűt: az inverz x mínusz 1, per 3. Ellenőrzés: a G sorszáma 7, 3-szor 7 plusz 1 az 22.', show: [sor('green', '✓', `f(x) = 3x + 1   ⟶   ${INV}(x) = ${tort('x − 1', '3')}`), ELL('3 · 7 + 1 = 22 ✓')] },
      { say: 'Ez a zokni–cipő szabály: amit utoljára vettél fel, azt veszed le először. Összetett függvény inverzénél is fordított a sorrend: az f kör g inverze a g inverz kör f inverz.', show: kiemelt('amber', 'Zokni–cipő szabály', `(f ∘ g)<sup>−1</sup> = g<sup>−1</sup> ∘ ${INV}`) },
      { say: 'Ha kedved van, fejtsd meg ezt a szót is: 28, 43, 67, 16, 55, 79.', show: jegyzet('28 · 43 · 67 · 16 · 55 · 79 = ?   (a megoldás a videó témája 😉)') },
    ] },
    // 13
    { kicker: 'Inverz képlete', title: 'Az inverz képlete négy lépésben', steps: [
      { say: 'Az inverz képletének receptje: ellenőrizd, hogy invertálható, és add meg az értékkészletet. Fejezd ki x-et y-nal. Cseréld fel a két betűt. Végül add meg az értelmezési tartományt, és ellenőrizz!',
        show: kiemelt('amber', 'Recept', '1. invertálható? R<sub>f</sub>   2. y = f(x)-ből x = …   3. x ⟷ y csere   4. D<sub>f<sup>−1</sup></sub> = R<sub>f</sub>, ellenőrzés') },
      { say: 'Példa: f x egyenlő 3x mínusz 1, per x plusz 2, ahol x nem mínusz 2. Szorzok a nevezővel, és felbontom a zárójelet: xy plusz 2y egyenlő 3x mínusz 1.', show: [lev('y', tort('3x − 1', 'x + 2'), '· (x + 2)      (x ≠ −2)'), lev('y(x + 2)', '3x − 1', 'zárójelbontás'), lev('xy + 2y', '3x − 1', '− 3x,  − 2y')] },
      { say: 'Az x-es tagokat egy oldalra viszem: xy mínusz 3x egyenlő mínusz 2y mínusz 1. Kiemelem az x-et: x-szer y mínusz 3 egyenlő mínusz 2y mínusz 1.', show: [lev('xy − 3x', '−2y − 1', 'x kiemelése'), lev('x(y − 3)', '−2y − 1', ': (y − 3)      (y ≠ 3)')] },
      { say: 'Osztok y mínusz 3-mal, ha az nem nulla. A számlálót és a nevezőt is megszorzom mínusz 1-gyel: x egyenlő 2y plusz 1, per 3 mínusz y.', show: [lev('x', tort('−2y − 1', 'y − 3'), 'bővítés (−1)-gyel'), lev('x', tort('2y + 1', '3 − y'))] },
    ] },
    // 14
    { kicker: 'Inverz képlete', title: 'Betűcsere, tartományok, ellenőrzés', steps: [
      { say: 'Minden y-hoz legfeljebb egy x jött ki: a függvény kölcsönösen egyértelmű. Ha y egyenlő 3, akkor 0 egyenlő mínusz 7 jön ki, ez lehetetlen. A 3-hoz tehát nincs x: az értékkészlet a valós számok, a 3 nélkül.', show: [lev('x(y − 3)', '−2y − 1', 'ha y = 3'), lev('0', '−7', 'ellentmondás'), sor('green', 'R', 'R<sub>f</sub> = ℝ \\ {3}')] },
      { say: 'Betűcsere után: az inverz 2x plusz 1, per 3 mínusz x. Értelmezési tartománya a valós számok a 3 nélkül, értékkészlete a valós számok a mínusz 2 nélkül.', show: [sor('blue', '⟷', `x = ${tort('2y + 1', '3 − y')}   ⟶   y = ${tort('2x + 1', '3 − x')}`), valasz(`${INV}(x) = ${tort('2x + 1', '3 − x')},   D = ℝ \\ {3},   R = ℝ \\ {−2}`)] },
      { say: 'Ellenőrzés: az inverz az 1-hez 3 per 2-t rendel. Az f 3 per 2-ben: 3,5 per 3,5, az 1. Visszakaptuk!', show: ELL(`${INV}(1) = ${tort('3', '2')},   f(1,5) = ${tort('4,5 − 1', '1,5 + 2')} = 1 ✓`) },
    ] },
    // 15
    { kicker: 'Grafikon', title: 'Tükrözés az y = x egyenesre', steps: [
      { say: 'Hogyan néz ki az inverz grafikonja? Legyen f x egyenlő 2x plusz 1. Az inverze x mínusz 1, per 2.',
        show: [GR('t', TUK, 'a 2x + 1 egyenes, a tükörtengely és az inverz', 560), cs('t', { mutat: ['f'] }), sor('blue', '1', `f(x) = 2x + 1,      ${INV}(x) = ${tort('x − 1', '2')}`)] },
      { say: 'Ha a 0; 1 pont rajta van f grafikonján, akkor az inverzén az 1; 0 pont van rajta: a két koordináta helyet cserél.', show: [cs('t', { mutat: ['p0+m0', 'yx'] }), cs('t', { mozgat: MOZ(0), delay: 1.6 }), cs('t', { delay: 3, mutat: ['s0+q0'] }), sor('purple', '2', '(a; b) ∈ f   ⟺   (b; a) ∈ f<sup>−1</sup>')] },
      { say: 'Ez a csere pontosan a tükrözés az y egyenlő x egyenesre. Az 1; 3 pontból 3; 1 lesz.', show: [cs('t', { mutat: ['p1+m1'] }), cs('t', { mozgat: MOZ(1), delay: 1.6 }), cs('t', { delay: 3, mutat: ['s1+q1'] })] },
      { say: 'A mínusz 2; mínusz 3 pontból mínusz 3; mínusz 2. A tükörképek egy egyenesen vannak: ez az inverz grafikonja.', show: [cs('t', { mutat: ['p2+m2'] }), cs('t', { mozgat: MOZ(2), delay: 1.6 }), cs('t', { delay: 3, mutat: ['s2+q2', 'fi'] }), valasz('f és f<sup>−1</sup> grafikonja tükrös az y = x egyenesre')] },
      { say: 'Hol metszi egymást a két grafikon? Növekvő függvénynél a tükörtengelyen: 2x plusz 1 egyenlő x. Kivonok x-et és 1-et: x egyenlő mínusz 1. A metszéspont a mínusz 1; mínusz 1.', show: [cs('t', { mutat: ['fx'] }), lev('2x + 1', 'x', '− x,  − 1'), lev('x', '−1', 'metszéspont: (−1; −1)')] },
      { say: 'Az exponenciális és a logaritmus is egymás tükörképe: ezt a 8.2-es emelt videóban láttad.', show: jegyzet('2<sup>x</sup> és log<sub>2</sub> x: egymás inverzei – lásd a 8.2 E videót.') },
    ] },
    // 16
    { kicker: 'Szűkítés', title: 'Az x² inverze: szűkítés', steps: [
      { say: 'Az x négyzet a valós számokon nem invertálható. Szűkítsük a 0-tól jobbra eső ágra! Ott szigorúan nő.',
        show: [GR('s', SZUK, 'az x négyzet jobb ága, az y = x egyenes és a gyök x', 540), cs('s', { mutat: ['jobb', 'bal'] }), sor('blue', '1', `f(x) = ${N('x')},   x ≥ 0`)] },
      { say: 'Tükrözzük az y egyenlő x egyenesre! A 2; 4 pontból 4; 2 lesz.', show: [cs('s', { mutat: ['yx', 'p+m'] }), cs('s', { mozgat: { m: K.tukor(OS, 2, 4) }, delay: 1.6 }), cs('s', { mutat: ['q'], delay: 3 })] },
      { say: 'A tükörkép a gyök x grafikonja. Az x négyzet inverze a 0-tól jobbra a gyök x.', show: [cs('s', { mutat: ['gy'] }), valasz(`f(x) = ${N('x')}  (x ≥ 0)   ⟶   ${INV}(x) = √x  (x ≥ 0)`)] },
      { say: 'Ha a bal ágat választjuk, az inverz a mínusz gyök x. Ezért kell mindig megmondani, melyik ágon dolgozunk.', show: [cs('s', { mutat: ['ng'] }), sor('red', '2', `f(x) = ${N('x')}  (x ≤ 0)   ⟶   ${INV}(x) = −√x  (x ≥ 0)`)] },
      { say: 'Egy függvény képletébe soha nem írunk plusz-mínuszt: a szűkített értelmezési tartomány dönti el az előjelet.', show: jegyzet('±√x nem függvény! Az előjelet a szűkített D<sub>f</sub> dönti el, mert R<sub>f<sup>−1</sup></sub> = D<sub>f</sub>.') },
    ] },
    // 17
    { kicker: 'Szűkítés', title: 'Példa: szűkített parabola inverze', steps: [
      { say: 'Példa: f x egyenlő x mínusz 1 a négyzeten, plusz 2, ahol x legalább 1. Ez a csúcstól jobbra eső ág, itt a függvény szigorúan nő. Az értékkészlet 2-től végtelenig.', show: sor('blue', '•', `f(x) = ${N('(x − 1)')} + 2,   x ≥ 1      R<sub>f</sub> = [2; ∞[`) },
      { say: 'Kifejezzük x-et. y egyenlő x mínusz 1 a négyzeten, plusz 2. Kivonok 2-t: y mínusz 2 egyenlő x mínusz 1 a négyzeten. Gyököt vonunk: gyök alatt y mínusz 2 egyenlő x mínusz 1 abszolút értéke.', show: [lev('y', `${N('(x − 1)')} + 2`, '− 2'), lev('y − 2', N('(x − 1)'), '√'), lev('√(y − 2)', '|x − 1|', 'x ≥ 1, ezért |x − 1| = x − 1')] },
      { say: 'Mivel x legalább 1, az x mínusz 1 nemnegatív, az abszolút érték elhagyható. Hozzáadok 1-et: x egyenlő 1 plusz gyök alatt y mínusz 2.', show: [lev('√(y − 2)', 'x − 1', '+ 1'), lev('1 + √(y − 2)', 'x')] },
      { say: 'Betűcsere: az inverz 1 plusz gyök alatt x mínusz 2, ahol x legalább 2. Az értékkészlete 1-től végtelenig.', show: valasz(`${INV}(x) = 1 + √(x − 2),   D = [2; ∞[,   R = [1; ∞[`) },
      { say: 'Ellenőrzés: az inverz a 6-hoz 1 plusz 2-t, vagyis 3-at rendel. Az f 3 az 2 a négyzeten plusz 2, vagyis 6.', show: ELL(`${INV}(6) = 1 + √4 = 3,      f(3) = ${N('2')} + 2 = 6 ✓`) },
    ] },
    // 18
    { kicker: 'Egyenlet', title: 'Az f(x) = f⁻¹(x) egyenlet', steps: [
      { say: 'Kedvelt érettségi kérdés: hol metszi egymást f és az inverze? Ha f szigorúan növekvő, minden metszéspont az y egyenlő x egyenesen van. Ilyenkor elég az f x egyenlő x egyenletet megoldani.',
        show: kiemelt('purple', 'Szigorúan növekvő f', `f(x) = ${INV}(x)   ⟺   f(x) = x`) },
      { say: 'Példa: f x egyenlő x négyzet mínusz 2, ahol x legalább 0. Ez szigorúan nő. Az f x egyenlő x egyenlet: x négyzet mínusz 2 egyenlő x. Kivonok x-et: x négyzet mínusz x mínusz 2 egyenlő 0.', show: [sor('blue', '•', `f(x) = ${N('x')} − 2,   x ≥ 0`), lev(`${N('x')} − 2`, 'x', '− x'), lev(`${N('x')} − x − 2`, '0')] },
    ] },
    // 19
    { kicker: 'Egyenlet', title: 'A közös pont kiszámítása', steps: [
      { say: 'Oldjuk meg az x négyzet mínusz x mínusz 2 egyenlő 0 egyenletet! Megoldóképlet: 1 plusz-mínusz gyök alatt 1 plusz 8, per 2. A gyök alatt 9, a gyöke 3. Az egyik megoldás 2, a másik mínusz 1. A mínusz 1 nincs benne az értelmezési tartományban, kiesik.', show: [lev(`${N('x')} − x − 2`, '0', 'megoldóképlet      (x ≥ 0)'), lev(XI('1,2'), tort('1 ± √(1 + 8)', '2')), lev(XI('1,2'), tort('1 ± 3', '2')), lev(XI(1), '2'), lev(XI(2), '−1', 'kiesik, mert x ≥ 0 kell')] },
      { say: 'A metszéspont a 2; 2. Ellenőrzés: az inverz gyök alatt x plusz 2, és gyök 4 az 2.', show: [valasz('metszéspont: (2; 2)'), ELL(`${INV}(x) = √(x + 2):   ${INV}(2) = √4 = 2 = f(2) ✓`)] },
    ] },
    // 20
    { kicker: 'Egyenlet', title: 'Ha a függvény csökkenő', steps: [
      { say: 'Csökkenő függvénynél vigyázz! Nézzük az f x egyenlő 4 per x függvényt, pozitív x-ekre! Kifejezem x-et. Szorzok x-szel: xy egyenlő 4. Osztok y-nal: x egyenlő 4 per y.', show: [lev('y', tort('4', 'x'), '· x      (x &gt; 0)'), lev('xy', '4', ': y'), lev('x', tort('4', 'y'), 'x ⟷ y csere')] },
      { say: 'Betűcsere után ugyanaz a képlet jön ki: ez a függvény önmaga inverze. A két grafikon mindenhol egybeesik, nem csak a tükörtengelyen.', show: [sor('purple', '!', `${INV}(x) = ${tort('4', 'x')} = f(x)   ⟶   minden x &gt; 0 megoldás`), jegyzet(`Az f(x) = x egyenlet itt csak az x = 2-t adná: csökkenő függvénynél ez kevés!`)] },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két feladat. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)  f(x) = √(x − 1),  g(x) = ${N('x')} + 1.  Add meg f(g(x)) és g(f(x)) képletét és legbővebb értelmezési tartományát!\nb)  Add meg az  f(x) = ${tort('x + 5', 'x − 1')}  (x ≠ 1) függvény inverzét!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben f g x egyenlő gyök alatt x négyzet, ami x abszolút értéke. Az x négyzet plusz 1 mindig legalább 1, tehát minden valós x jó.', show: [lev('f(g(x))', `√(${N('x')} + 1 − 1)`, 'összevonás'), lev('', `√${N('x')}`), lev('', '|x|', 'D = ℝ')] },
      { say: 'A g f x egyenlő gyök x mínusz 1 a négyzeten, plusz 1. Ez x mínusz 1, plusz 1, vagyis x. De csak ott, ahol a gyök létezik: x legalább 1.', show: [lev('g(f(x))', `${N('(√(x − 1))')} + 1`, 'x ≥ 1 kell a gyök miatt!', { uj: true, tone: 'purple' }), lev('', 'x − 1 + 1', 'összevonás', { tone: 'purple' }), lev('', 'x', 'D = [1; ∞[', { tone: 'purple' })] },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a b) megoldása', steps: [
      { say: 'A b) részben kifejezem x-et. Szorzok a nevezővel, és felbontom a zárójelet: xy mínusz y egyenlő x plusz 5.', show: [lev('y', tort('x + 5', 'x − 1'), '· (x − 1)      (x ≠ 1)'), lev('y(x − 1)', 'x + 5', 'zárójelbontás'), lev('xy − y', 'x + 5', '− x,  + y')] },
      { say: 'Az x-es tagokat egy oldalra viszem, és kiemelem az x-et: x-szer y mínusz 1 egyenlő y plusz 5. Osztok y mínusz 1-gyel, ha az nem nulla.', show: [lev('xy − x', 'y + 5', 'x kiemelése'), lev('x(y − 1)', 'y + 5', ': (y − 1)      (y ≠ 1)'), lev('x', tort('y + 5', 'y − 1'), 'x ⟷ y csere')] },
      { say: 'Betűcsere után az inverz x plusz 5 per x mínusz 1: ugyanaz, mint f! Ez a függvény önmaga inverze.', show: valasz(`${INV}(x) = ${tort('x + 5', 'x − 1')} = f(x),      x ≠ 1`) },
      { say: 'Ha az a) részben g f x-re a valós számokat írtad, az egyszerűsítés csapdájába estél.', show: jegyzet('g(f(x)) = x, de csak x ≥ 1-re: a belső √(x − 1) miatt!') },
    ] },
    // 23
    { kicker: 'Vigyázz!', title: 'Tipikus hibák', steps: [
      { say: 'Az első tipikus hiba: az f inverzet 1 per f-nek venni.', show: sor('red', '1', `${INV}(x) ≠ 1 / f(x)`) },
      { say: 'A második: felcserélni a sorrendet. f g x-ben a belső g hat először!', show: sor('red', '2', 'f(g(x)): előbb g, aztán f') },
      { say: 'A harmadik: plusz-mínusz a képletben. Az előjelet a szűkített értelmezési tartomány dönti el.', show: sor('red', '3', '±√… nem függvény: a szűkítés dönt') },
      { say: 'A negyedik: elfelejteni az inverz értelmezési tartományát. Ez mindig az f értékkészlete.', show: sor('red', '4', `D<sub>f<sup>−1</sup></sub> = R<sub>f</sub>   –   ki kell írni!`) },
      { say: 'Az ötödik: csökkenő függvénynél csak az f x egyenlő x egyenletet megoldani. Ott a tükörtengelyen kívül is lehet metszéspont.', show: sor('red', '5', `csökkenő f:  f(x) = ${INV}(x)  nem mindig  f(x) = x`) },
    ] },
    // 24
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az f g x-ben előbb a g hat, aztán az f. A sorrend általában nem cserélhető fel.', show: sor('blue', '1', '(f ∘ g)(x) = f(g(x)),   f ∘ g ≠ g ∘ f') },
      { say: 'Az összetett függvény értelmezési tartománya: x a g értelmezési tartományában, és g x az f értelmezési tartományában. Egyszerűsítés előtt!', show: sor('purple', '2', 'x ∈ D<sub>g</sub>  és  g(x) ∈ D<sub>f</sub>   (egyszerűsítés előtt!)') },
      { say: 'Csak a kölcsönösen egyértelmű függvény invertálható: ezt a vízszintes egyenes próbája mutatja. Ha kell, szűkíts!', show: sor('green', '3', 'vízszintes egyenes próbája;   szűkítés szigorúan monoton részre') },
      { say: 'Az inverz képlete: x kifejezése, betűcsere. Az értelmezési tartomány és az értékkészlet helyet cserél, a grafikon tükröződik az y egyenlő x egyenesre.', show: sor('amber', '4', 'x kifejezése, x ⟷ y;   D ⟷ R;   tükrözés az y = x egyenesre') },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk, köztük két igazi érettségi feladaton. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
