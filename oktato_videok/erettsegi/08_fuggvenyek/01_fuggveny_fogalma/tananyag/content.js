// Érettségi · 8. Függvények · 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/01-fuggveny-fogalma (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
// Grafikonok: a közös ../../grafikon.js (G.koord); a nyíldiagram és a tengelyre vetítés: ../abrak81.js.
// Az 1.2 feladatmegoldó értelmezési tartomány példáit (√(x − 2), 1 : (x + 3), √(6 − 2x), √(x + 1) : (x − 4)) nem ismétli.
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const K = require('../abrak81');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const rel = (bal, jel, jobb, muv, o) => lev(bal, jobb, muv, { jel, ...o });   // levezetéssor más relációval: ≥, ≤, &lt;, &gt;, ≠
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 660 });
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 250, axisY: 170, big, ...o });

// ---- 12–13. dia: a leolvasós grafikon (töröttvonal), D = [−4; 4[, R = [−2; 3] ----
const CS = [[-4, 1], [-1, -2], [1, 2], [2, 3], [4, 1]];
const tort5 = (x) => { for (let i = 0; i < CS.length - 1; i++) { const [a, fa] = CS[i], [b, fb] = CS[i + 1]; if (x >= a - 1e-9 && x <= b + 1e-9) return fa + ((fb - fa) * (x - a)) / (b - a); } return NaN; };
const OL = { from: -5, to: 5, lo: -3, hi: 4, sz: 640 };
const LEOLV = K.bovit(G.koord({ ...OL,
  gorbek: [{ k: 'f', f: tort5, from: -4, to: 4, nev: 'f', nevX: 2.6, szin: 'lila', n: 800 }],
  pontok: [{ k: 'k1', x: -4, y: 1, szin: 'lila' }, { k: 'k2', x: 4, y: 1, ures: true, szin: 'lila' },
    { k: 'c1', x: 1, y: 2, szin: 'zold', cimke: 'x = 1', bal: true }, { k: 'c2', x: 3, y: 2, szin: 'zold', cimke: 'x = 3' },
    { k: 'p1', x: -1, y: -2, szin: 'kek', cimke: '(−1; −2)', fent: false }],
  vonalak: [{ k: 'vx', x1: -4, y1: 1, x2: -4, y2: 0 }, { k: 'vx2', x1: 4, y1: 1, x2: 4, y2: 0 },
    { k: 'vy', x1: -1, y1: -2, x2: 0, y2: -2, szin: 'lila' }, { k: 'vy2', x1: 2, y1: 3, x2: 0, y2: 3, szin: 'lila' },
    { k: 'c', x1: -5, y1: 2, x2: 5, y2: 2, szin: 'zold' }] }),
  K.vetulet(OL, [{ k: 'dx', ten: 'x', a: -4, b: 4, za: true, zb: false, szin: 'sarga' },
    { k: 'ry', ten: 'y', a: -2, b: 3, za: true, zb: true, szin: 'lila' }]));

// ---- 11. dia: függőleges egyenes próbája (egyenlő egységek a két tengelyen, hogy a kör kör legyen) ----
const OP = { from: -4, to: 4, lo: -4, hi: 4, w: 760, h: 750, sz: 560 };
const EGYS = (760 - 80) / 8;   // px / egység
const PROBA = G.koord({ ...OP,
  gorbek: [{ k: 'par', f: (x) => x * x - 3, nev: 'y = x² − 3', nevX: -3.2, szin: 'kek' },
    { k: 'k1', f: (x) => Math.sqrt(9 - x * x), from: -3, to: 3, szin: 'lila', n: 900 }, { k: 'k2', f: (x) => -Math.sqrt(9 - x * x), from: -3, to: 3, szin: 'lila', n: 900 }],
  vonalak: [{ k: 'v', x1: -3.5, y1: -4, x2: -3.5, y2: 4, szin: 'piros' }],
  pontok: [{ k: 'pp', x: 2, y: 1, szin: 'piros' }, { k: 'pk', x: 1, y: Math.sqrt(8), szin: 'piros' }, { k: 'pk2', x: 1, y: -Math.sqrt(8), szin: 'piros' }] });

// ---- 9. dia: f(x) = 2x − 1 grafikonja ----
const MOD = G.koord({ from: -3, to: 4, lo: -4, hi: 6, sz: 560,
  gorbek: [{ k: 'f', f: (x) => 2 * x - 1, nev: 'y = 2x − 1', nevX: 2.4 }],
  pontok: [[-1, -3], [0, -1], [1, 1], [2, 3]].map(([x, y], i) => ({ k: 'p' + i, x, y, szin: 'kek' })) });

// ---- 10. dia: szakaszosan megadott függvény ----
const SZAK = G.koord({ from: -4, to: 3, lo: -4, hi: 8, sz: 560,
  gorbek: [{ k: 'g1', f: (x) => 2 * x + 3, to: 0, szin: 'kek', nev: '2x + 3', nevX: -3.4 }, { k: 'g2', f: (x) => x * x - 1, from: 0, szin: 'lila', nev: 'x² − 1', nevX: 2.2 }],
  pontok: [{ k: 'u', x: 0, y: 3, ures: true, szin: 'kek' }, { k: 't', x: 0, y: -1, szin: 'lila' },
    { k: 'q1', x: -2, y: -1, szin: 'zold', cimke: '(−2; −1)', fent: false }, { k: 'q2', x: 2, y: 3, szin: 'zold', cimke: '(2; 3)', bal: true }] });

module.exports = {
  id: 'erettsegi_8_1_fuggveny_fogalma',
  course: 'Érettségi · 8. Függvények',
  lesson: 'A függvény fogalma, értelmezési tartomány, értékkészlet',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a függvény fogalmáról lesz szó: erre épül az érettségi összes függvényes feladata.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Minden emberhez hozzárendeljük az édesanyját. Ez függvény? És ha fordítva, minden anyához a gyerekét rendeljük?',
      show: [{ t: 'iras', text: 'ember ⟶ az édesanyja', at: 0.25 }, { t: 'iras', text: 'anya ⟶ a gyereke', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondolkozz rajta! A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mitől függvény egy hozzárendelés, mi az értelmezési tartomány és az értékkészlet, hogyan olvasod le őket a grafikonról, és mi a legbővebb értelmezési tartomány.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi a függvény?', szo: 'mitől függvény' },
        { html: 'Értelmezési tartomány, értékkészlet', szo: 'értékkészlet' },
        { html: 'Leolvasás a grafikonról', szo: 'grafikonról' },
        { html: 'Legbővebb értelmezési tartomány', szo: 'legbővebb' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.1', title: 'A függvény fogalma, értelmezési tartomány, értékkészlet', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A függvény fogalma minden függvényes feladat alapja. Szinte minden érettségin előjön, legtöbbször 2-4 pontos kérdésekben.', show: kiemelt('blue', 'Minden függvényes feladat alapja', 'helyettesítési érték, értelmezési tartomány, értékkészlet') },
      { say: 'Az első részben gyakran kérdezik: mit rendel a függvény egy adott számhoz? Ez a helyettesítési érték.', show: sor('green', '1', 'I. rész: „Mit rendel az f függvény az x = 3,5-hez?”') },
      { say: 'Kérik a legbővebb értelmezési tartományt is: hol van értelme a képletnek, ha tört, gyök vagy logaritmus van benne?', show: sor('purple', '2', 'legbővebb értelmezési tartomány: tört, gyök, logaritmus') },
      { say: 'És grafikonról is kell olvasni: értelmezési tartományt, értékkészletet, függvényértéket.', show: sor('indigo', '3', 'leolvasás a grafikonról: értelmezési tartomány, értékkészlet, f(x)') },
      { say: 'A második részben egy szöveges helyzethez kell hozzárendelési szabályt írni, például egy taxi viteldíjához.', show: sor('amber', '4', 'II. rész: szövegből hozzárendelési szabály (taxi, hőmérséklet-modell)') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a függvény?', steps: [
      { say: 'Kezdjük a definícióval! A függvény egy hozzárendelés: az A halmaz minden eleméhez a B halmaz pontosan egy elemét rendeli.',
        show: [GR('n', K.nyil({ A: ['−2', '−1', '0', '1', '2'], B: ['0', '1', '4', '9'], cimA: 'A', cimB: 'B', nyilak: [[0, 2], [1, 1], [2, 0], [3, 1], [4, 2]], sz: 560 }), 'nyíldiagram: az A halmaz elemei a négyzetükhöz', 580),
          kiemelt('blue', 'Függvény', 'Az A halmaz <b>minden</b> eleméhez a B halmaz <b>pontosan egy</b> elemét rendeli.   f: A → B,   x ↦ f(x)')] },
      { say: 'Nézzünk egy példát: minden számhoz a négyzetét rendeljük. A mínusz 2 a 4-be megy, a mínusz 1 az 1-be, a 0 a 0-ba.', show: cs('n', { mutat: ['n0', 'n1', 'n2'] }) },
      { say: 'Az 1 is az 1-be megy, a 2 is a 4-be.', show: cs('n', { mutat: ['n3', 'n4'] }) },
      { say: 'Minden bal oldali elemből pontosan egy nyíl indul. Ez tehát függvény.', show: [cs('n', { mutat: ['ok'] }), sor('green', '✓', 'minden elemből <b>pontosan egy</b> nyíl indul')] },
      { say: 'Az nem baj, hogy a 4-be két nyíl is érkezik, és az sem, hogy a 9-be egy sem. A jobb oldalon ez megengedett.',
        show: [cs('n', { szin: [['b2', 'sarga'], ['b3', 'szurke']] }), sor('amber', '💡', 'a 4-be két nyíl érkezik, a 9-be egy sem: ez <b>megengedett</b>')] },
      { say: 'Az x-et változónak hívjuk, az f x-et az x helyhez tartozó függvényértéknek.', show: sor('purple', 'x', 'x: változó (hely)      f(x): függvényérték (kép)') },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Mikor nem függvény?', steps: [
      { say: 'Mikor nem függvény egy hozzárendelés? Nézd ezt a nyíldiagramot!',
        show: GR('m', K.nyil({ A: ['1', '2', '3'], B: ['5', '6', '7'], cimA: 'A', cimB: 'B', nyilak: [[0, 0], [1, 1], [1, 2, 'piros']], sz: 560 }), 'nyíldiagram, amely nem függvény', 580) },
      { say: 'Az 1-ből egy nyíl indul az 5-be. A 2-ből viszont kettő: a 6-ba és a 7-be.', show: [cs('m', { mutat: ['n0', 'n1', 'n2'] }), sor('red', '1', 'a 2-ből <b>két</b> nyíl indul: nem egyértelmű')] },
      { say: 'A 3-ból pedig egy sem indul. Ez is baj: minden elemhez kell, hogy tartozzon valami.', show: [cs('m', { szin: [['b1', 'piros'], ['b2', 'piros'], ['a2', 'piros']] }), sor('red', '2', 'a 3-ból <b>egy sem</b> indul: hiányzik a hozzárendelés')] },
      { say: 'Ez tehát nem függvény.', show: cs('m', { mutat: ['x'] }) },
      { say: 'A szabály röviden: a bal oldalon minden elemből pontosan egy nyíl induljon. Ez a két feltétel: létezés és egyértelműség.',
        show: kiemelt('amber', 'Aranyszabály', '<b>Tilos:</b> egy x-hez két különböző y.<br><b>Szabad:</b> két x-hez ugyanaz az y;  B-ben maradhat „árva” elem.') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Minden emberhez hozzárendeljük az édesanyját. Anna és Bence testvérek, az anyjuk Éva. Csilla anyja Kati.',
        show: [GR('e', K.nyil({ A: ['👧 Anna', '👦 Bence', '🧒 Csilla'], B: ['👩 Éva', '👩 Kati'], cimA: 'emberek', cimB: 'anyák', nyilak: [[0, 0], [1, 0], [2, 1], [0, 0, 'piros', 'v'], [1, 0, 'piros', 'v'], [2, 1, 'kek', 'v']], m: 34, sz: 560 }), 'emberekhez az édesanyjuk', 580),
          sor('blue', '1', 'ember ⟶ az édesanyja')] },
      { say: 'Mindenkinek pontosan egy édesanyja van. Az nem baj, hogy Anna és Bence ugyanoda mutat. Ez függvény!', show: [cs('e', { mutat: ['n0', 'n1', 'n2', 'ok'] }), sor('green', '✓', 'mindenkinek <b>pontosan egy</b> anyja van: <b>függvény</b>')] },
      { say: 'Most fordítva: minden anyához a gyerekét. Évához Anna is és Bence is tartozik. Egy elemből két nyíl indulna!',
        show: [cs('e', { rejt: ['n0', 'n1', 'n2', 'ok'], mutat: ['n3+n4', 'n5'], szin: [['b0', 'piros']] }), sor('red', '2', 'anya ⟶ a gyereke:   Éva ⟶ Anna <b>és</b> Bence')] },
      { say: 'Ez tehát nem függvény. Ugyanaz a kapcsolat, csak a másik irányban: az egyik irányban függvény, a másikban nem.',
        show: [cs('e', { mutat: ['x'] }), valasz('ember ⟶ anyja: <b>függvény</b><br>anya ⟶ gyereke: <b>nem függvény</b>')] },
      { say: 'Hasonló a születési hónap: minden tanulóhoz a születési hónapja függvény, de a hónaphoz a benne született tanulók már nem.', show: jegyzet('Tanuló ⟶ születési hónap: függvény.  Hónap ⟶ tanulók: nem az.') },
    ] },
    // 6
    { kicker: 'Fogalmak', title: 'Értelmezési tartomány, képhalmaz, értékkészlet', steps: [
      { say: 'Három halmazt kell megkülönböztetni. Az értelmezési tartomány a megengedett bemenetek halmaza. Jele D f.', show: sor('blue', 'D', `értelmezési tartomány (${D}): a megengedett <b>bemenetek</b> halmaza`) },
      { say: 'A képhalmaz az a halmaz, ahonnan a kimenetek kerülnek ki. Valós függvényeknél ez legtöbbször a valós számok halmaza.', show: sor('indigo', 'B', 'képhalmaz: ahonnan a kimenetek kerülnek ki (általában ℝ)') },
      { say: 'Az értékkészlet a ténylegesen felvett értékek halmaza. Jele R f. Ez mindig része a képhalmaznak.', show: sor('purple', 'R', `értékkészlet (${R}): a <b>ténylegesen felvett</b> értékek halmaza`) },
      { say: 'Példa: az x négyzet függvény a valós számokon. A képhalmaz a valós számok, de negatív értéket sosem vesz fel. Az értékkészlet 0-tól végtelenig tart.',
        show: sor('blue', '1', `f: ℝ → ℝ,  f(x) = ${N('x')}:      ${D} = ℝ,   ${R} = [0; ∞[`) },
      { say: 'Ha az értelmezési tartomány csak néhány szám, az értékkészlet is csak néhány szám. Legyen az x négyzet mínusz 1 értelmezve a mínusz 2, mínusz 1, 0, 1, 2 számokon.',
        show: sor('green', '2', `f: {−2; −1; 0; 1; 2} → ℝ,   f(x) = ${N('x')} − 1`) },
      { say: 'A 2 és a mínusz 2 képe 3, az 1 és a mínusz 1 képe 0, a 0 képe mínusz 1. Az értékkészlet három szám: mínusz 1, 0 és 3. Nem intervallum!',
        show: eredmeny(`${R} = {−1; 0; 3}      (nem a [−1; 3] intervallum!)`) },
    ] },
    // 7
    { kicker: 'Jelölések', title: 'Intervallumok', steps: [
      { say: 'Az értelmezési tartományt és az értékkészletet legtöbbször intervallummal adjuk meg. Nézzük a jelöléseket!',
        show: [VONAL('i', -4, 5, [-2, 3]), { t: 'do', id: 'i', szakasz: [{ a: -2, b: 3, za: true, zb: false, tone: 'blue' }], delay: 1.2 }] },
      { say: 'Ez a mínusz 2-től 3-ig tartó intervallum. A mínusz 2 benne van: teli karika, szögletes zárójel befelé. A 3 nincs benne: üres karika, a zárójel kifelé fordul.',
        show: sor('blue', '1', '[−2; 3[ :   −2 ≤ x &lt; 3      (teli karika: a zárójel befelé, üres karika: kifelé)') },
      { say: 'Zárt intervallum: mindkét végpont benne van. Nyílt intervallum: egyik sincs benne.', show: sor('green', '2', 'zárt: [a; b]      nyílt: ]a; b[   (a könyvekben (a; b) is)') },
      { say: 'A végtelen felé mindig nyílt a zárójel, mert a végtelen nem szám.', show: sor('purple', '3', '[0; ∞[      ]−∞; 3[      a ∞ felé mindig nyílt') },
      { say: 'Ha csak egy számot kell kivenni, így írjuk: a valós számok, a 2 kivételével.', show: sor('amber', '4', 'ℝ \\ {2}   =   ]−∞; 2[ ∪ ]2; ∞[') },
    ] },
    // 8
    { kicker: 'Számolás', title: 'Helyettesítési érték', steps: [
      { say: 'Legyen f x egyenlő x négyzet mínusz 3x. Mit rendel a függvény a mínusz 2-höz? Ez a helyettesítési érték. Az x helyére mínusz 2-t írunk, zárójelben: mínusz 2 a négyzeten, mínusz 3-szor mínusz 2.', show: [sor('blue', 'f', `f(x) = ${N('x')} − 3x      f(−2) = ?`), lev('f(−2)', `${N('(−2)')} − 3 · (−2)`, 'szorzás')] },
      { say: 'Mínusz 2 a négyzeten az 4. Mínusz 3-szor mínusz 2 az plusz 6. Összesen 10.', show: [lev('', '4 + 6', 'összevonás'), lev('', '<b>10</b>')] },
      { say: 'A mínusz 2 a hely, az x tengelyen. A 10 az érték, az y tengelyen.', show: sor('indigo', '💡', '−2: a <b>hely</b> (x tengely)      10: az <b>érték</b> (y tengely)') },
    ] },
    // 9
    { kicker: 'Számolás', title: 'Fordítva: hol lesz az érték 4?', steps: [
      { say: 'A fordított kérdés: melyik x-hez rendeli a függvény a 4-et? Ez egy egyenlet: x négyzet mínusz 3x egyenlő 4. Kivonok 4-et: x négyzet mínusz 3x mínusz 4 egyenlő nulla.', show: [sor('blue', 'f', `f(x) = ${N('x')} − 3x      f(x) = 4,   x = ?`), lev(`${N('x')} − 3x`, '4', '− 4'), lev(`${N('x')} − 3x − 4`, '0')] },
      { say: 'Megoldóképlet: 3 plusz-mínusz gyök alatt 9 plusz 16, per 2. A gyök alatt 25, a gyöke 5.', show: [lev('x<sub>1,2</sub>', tort('3 ± √(9 + 16)', '2')), lev('x<sub>1,2</sub>', tort('3 ± 5', '2'))] },
      { say: 'A plusz ággal 8 per 2, az 4. A mínusz ággal mínusz 2 per 2, az mínusz 1.', show: [lev(XI(1), '4'), lev(XI(2), '−1')] },
      { say: 'Ellenőrzés: 16 mínusz 12, az 4. És 1 plusz 3, az is 4. Két hely is van, ahol a függvény értéke 4.', show: ELL('f(4) = 16 − 12 = 4 ✓      f(−1) = 1 + 3 = 4 ✓') },
    ] },
    // 10
    { kicker: 'Számolás', title: 'Rajta van a pont a grafikonon?', steps: [
      { say: 'Behelyettesítés kell ahhoz is, hogy egy pont rajta van-e a grafikonon. Maradunk az x négyzet mínusz 3x függvénynél. A P pont mínusz 2; 10. Az f mínusz 2 éppen 10, tehát rajta van.', show: [sor('blue', 'f', `f(x) = ${N('x')} − 3x`), sor('green', '✓', 'P(−2; 10):   f(−2) = 10   ⟶   rajta van')] },
      { say: 'A Q pont 1; 2. Az f 1 az 1 mínusz 3, vagyis mínusz 2. Ez nem 2, tehát a Q nincs rajta.', show: sor('red', '✗', 'Q(1; 2):   f(1) = 1 − 3 = −2 ≠ 2   ⟶   nincs rajta') },
      { say: 'És egy fontos tanács: negatív számnál mindig tegyél zárójelet! Legyen g x egyenlő mínusz x négyzet plusz 2x. A g mínusz 3: mínusz, mínusz 3 a négyzeten, plusz 2-szer mínusz 3.', show: [sor('purple', 'g', `g(x) = −${N('x')} + 2x      g(−3) = ?`), lev('g(−3)', `−${N('(−3)')} + 2 · (−3)`, 'szorzás')] },
      { say: 'Előbb a négyzet: 9, és előtte ott marad a mínusz. Tehát nem 9 mínusz 6, hanem mínusz 9 mínusz 6, vagyis mínusz 15.', show: [lev('', '−9 − 6', 'összevonás'), lev('', '<b>−15</b>')] },
    ] },
    // 11
    { kicker: 'Megadás', title: 'A függvény négy arca', steps: [
      { say: 'Egy függvényt többféleképpen adhatunk meg. Az első a képlet, vagyis a hozzárendelési szabály: f x egyenlő 2x mínusz 1.',
        show: [GR('g', MOD, 'az y = 2x − 1 egyenes', 580), sor('blue', '1', 'képlet:   f(x) = 2x − 1')] },
      { say: 'A második az értéktáblázat: néhány x és a hozzá tartozó érték.', show: [fej(['x', '−1', '0', '1', '2'], '1.3fr 1fr 1fr 1fr 1fr'), tabla(['f(x)', '−3', '−1', '1', '3'], '1.3fr 1fr 1fr 1fr 1fr')] },
      { say: 'A harmadik a grafikon. A táblázat pontjait felrajzolom, és összekötöm őket.', show: cs('g', { mutat: ['p0', 'p1', 'p2', 'p3', 'f'] }) },
      { say: 'A negyedik a szöveg: minden számhoz a kétszeresénél 1-gyel kisebb számot rendeljük.', show: sor('purple', '4', 'szöveg:   „a kétszeresénél 1-gyel kisebb szám”') },
      { say: 'A feladat sokszor az, hogy egyikből a másikba válts: szövegből képletet írj, vagy képletből grafikont rajzolj.', show: jegyzet('Gyakori feladat: szöveg ⟶ képlet, képlet ⟶ táblázat ⟶ grafikon') },
    ] },
    // 12
    { kicker: 'Megadás', title: 'Szakaszosan megadott függvény', steps: [
      { say: 'Néha a függvény képlete attól függ, hol jársz. Ha x negatív, akkor 2x plusz 3, ha x legalább 0, akkor x négyzet mínusz 1.',
        show: [GR('s', SZAK, 'szakaszosan megadott függvény grafikonja', 580), sor('blue', 'f', `f(x) = 2x + 3,  ha x &lt; 0;      f(x) = ${N('x')} − 1,  ha x ≥ 0`)] },
      { say: 'A grafikon két darabból áll: egy egyenesdarabból és egy parabolaívből.', show: cs('s', { mutat: ['g1', 'g2'] }) },
      { say: 'Az x egyenlő 0-nál a parabola érvényes: ott teli pont van, mínusz 1-ben. Az egyenes végén, a 3-ban üres karika: azt a pontot nem veszi fel.', show: [cs('s', { mutat: ['u+t'] }), sor('purple', '0', 'x = 0 a második ágba esik: f(0) = −1 (teli),   a (0; 3) üres karika')] },
      { say: 'Behelyettesítés előtt mindig nézd meg, melyik ágba esik a szám! A mínusz 2 negatív, az első ág kell: f mínusz 2 egyenlő mínusz 1.', show: [cs('s', { mutat: ['q1'] }), sor('green', '1', 'f(−2):  −2 &lt; 0 ⟶ 2 · (−2) + 3 = −1')] },
      { say: 'A 2 pozitív, a második ág kell: 4 mínusz 1, az 3.', show: [cs('s', { mutat: ['q2'] }), sor('green', '2', `f(2):  2 ≥ 0 ⟶ ${N('2')} − 1 = 3`)] },
      { say: 'Ilyen a valóságban a parkolási díj, a postaköltség vagy az adósávok.', show: jegyzet('Szakaszos függvény a valóságban: parkolási díj, postaköltség, adósávok') },
    ] },
    // 13
    { kicker: 'Grafikon', title: 'A függőleges egyenes próbája', steps: [
      { say: 'Egy függvény grafikonja azoknak a pontoknak a halmaza, amelyeknek az első koordinátája x, a második f x. Mivel minden x-hez egyetlen érték tartozik, nem lehet két pont egymás fölött.',
        show: [GR('p', PROBA, 'parabola és kör, függőleges egyenessel', 580), kiemelt('blue', 'Függőleges egyenes próbája', 'Függvény grafikonja, ha <b>minden</b> függőleges egyenes <b>legfeljebb egy</b> pontban metszi.')] },
      { say: 'Nézzük a parabolát! Egy függőleges egyenest végighúzok rajta.', show: cs('p', { mutat: ['par', 'v'] }) },
      { say: 'Akárhol állok meg, az egyenes egyetlen pontban metszi a parabolát. Ez függvény grafikonja.', show: [cs('p', { mozgat: { v: [5.5 * EGYS, 0] }, mutat: ['pp'] }), sor('green', '✓', 'parabola: mindig <b>1</b> metszéspont ⟶ függvény')] },
      { say: 'Most egy kör jön. Az egyenest újra végighúzom.', show: cs('p', { rejt: ['par', 'pp'], mozgat: { v: [0, 0] }, mutat: ['k1+k2'] }) },
      { say: 'Itt az egyenes két pontban metszi a kört: egy x-hez két y tartozna. A kör nem függvény grafikonja.', show: [cs('p', { mozgat: { v: [4.5 * EGYS, 0] }, mutat: ['pk+pk2'] }), sor('red', '✗', 'kör: <b>2</b> metszéspont ⟶ nem függvény')] },
      { say: 'Ha egy függőleges egyenes nem metszi a görbét, az nem baj: az a szám egyszerűen nincs benne az értelmezési tartományban.', show: jegyzet('0 metszéspont nem baj: az az x nem eleme az értelmezési tartománynak.') },
    ] },
    // 14
    { kicker: 'Grafikon', title: 'Értelmezési tartomány és értékkészlet a grafikonról', steps: [
      { say: 'Itt egy függvény grafikonja. A bal végén teli pont, a jobb végén üres karika.', show: [GR('l', LEOLV, 'töröttvonal grafikon teli és üres végponttal', 660), cs('l', { mutat: ['f', 'k1+k2'] })] },
      { say: 'Az értelmezési tartományt az x tengelyről olvasod le: képzeld el, hogy felülről rávilágítasz, és nézd az árnyékot.', show: cs('l', { mutat: ['vx+vx2', 'dx'] }) },
      { say: 'Mínusz 4-től 4-ig tart. A mínusz 4 benne van, mert ott teli pont van. A 4 nincs benne, mert ott üres karika van.', show: sor('blue', 'D', `${D} = [−4; 4[`) },
      { say: 'Az értékkészletet az y tengelyről olvasod le, lentről felfelé. A legkisebb érték mínusz 2, a legnagyobb 3.', show: [cs('l', { mutat: ['vy+vy2', 'ry'] }), sor('purple', 'R', `${R} = [−2; 3]`)] },
      { say: 'Vigyázz: az 1-et a jobb végén nem veszi fel, de a bal végén igen, a teli pontban! Ezért az 1 benne van az értékkészletben.', show: jegyzet('Az üres karikánál kimaradó érték is benne lehet az értékkészletben, ha a görbe máshol felveszi!') },
      { say: 'Ne cseréld fel a két tengelyt! Értelmezési tartomány: vízszintes tengely. Értékkészlet: függőleges tengely.', show: eredmeny('Értelmezési tartomány ⟷ x tengely      Értékkészlet ⟷ y tengely') },
    ] },
    // 15
    { kicker: 'Grafikon', title: 'Függvényérték és egyenlet a grafikonról', steps: [
      { say: 'Ugyanerről a grafikonról a függvényértéket is leolvashatod. Mennyi f mínusz 1? Az x tengelyen a mínusz 1-hez megyek, onnan a grafikonig.',
        show: [GR('l2', LEOLV, 'töröttvonal grafikon', 660), cs('l2', { mutat: ['f', 'k1+k2', 'p1'] }), sor('blue', '1', 'f(−1) = −2      f(2) = 3')] },
      { say: 'A fordított kérdés: hol lesz a függvény értéke 2? Húzz egy vízszintes egyenest a 2-es magasságban!', show: cs('l2', { mutat: ['c'] }) },
      { say: 'Két helyen metszi a grafikont: az 1-nél és a 3-nál. Ezek az x-ek a megoldások.', show: [cs('l2', { mutat: ['c1', 'c2'] }), sor('green', '2', 'f(x) = 2   ⟶   x = 1   vagy   x = 3')] },
      { say: 'És hol lesz az értéke mínusz 3? A mínusz 3-as magasságban húzott egyenes sehol sem metszi a grafikont, tehát ilyen x nincs. A mínusz 3 nincs az értékkészletben.', show: sor('red', '3', `f(x) = −3:  nincs metszéspont ⟶ −3 ∉ ${R}`) },
      { say: 'Az f x egyenlő c egyenletnek tehát pontosan akkor van megoldása, ha a c benne van az értékkészletben.', show: jegyzet(`f(x) = c megoldható   ⟺   c ∈ ${R}`) },
    ] },
    // 16
    { kicker: 'Kikötések', title: 'A legbővebb értelmezési tartomány', steps: [
      { say: 'Ha csak a képletet adják meg, a legbővebb értelmezési tartományt keressük: azokat a valós számokat, amelyekre a képlet minden művelete elvégezhető.',
        show: kiemelt('blue', 'Legbővebb értelmezési tartomány', 'Azok a valós számok, amelyekre a képlet <b>minden</b> művelete elvégezhető.') },
      { say: 'Az első kikötés: tört nevezője nem lehet nulla.', show: sor('blue', '1', 'tört:   nevező ≠ 0') },
      { say: 'A második: négyzetgyök alatt nem állhat negatív szám. Nulla lehet!', show: sor('green', '2', 'négyzetgyök:   gyök alatt ≥ 0') },
      { say: 'A harmadik: a logaritmus mögött csak pozitív szám állhat. Itt a nulla sem jó!', show: sor('purple', '3', 'logaritmus:   lg A(x) ⟶ A(x) &gt; 0') },
      { say: 'A tangensnél is van kikötés, azt a trigonometriánál nézzük meg.', show: sor('indigo', '4', 'tangens: a trigonometria témakörében') },
      { say: 'Ha a képletben csak összeadás, kivonás, szorzás, abszolút érték vagy köbgyök van, nincs kikötés: az értelmezési tartomány a valós számok halmaza.', show: jegyzet(`Polinom, |x|, köbgyök, 2<sup>x</sup>: nincs kikötés, ${D} = ℝ`) },
    ] },
    // 17
    { kicker: 'Kikötések', title: 'Kikötések a gyakorlatban', steps: [
      { say: 'Nézzük meg a gyakorlatban! Gyök alatt 2x mínusz 6. A gyök alatt legalább 0 kell: 2x mínusz 6 nagyobb vagy egyenlő, mint 0.', show: [sor('blue', '1', 'f(x) = √(2x − 6)'), rel('2x − 6', '≥', '0', '+ 6')] },
      { say: 'Hozzáadok 6-ot: 2x legalább 6. Osztok 2-vel: x legalább 3. Az értelmezési tartomány 3-tól végtelenig tart, és a 3 is benne van.', show: [rel('2x', '≥', '6', ': 2'), rel('x', '≥', '3', `tehát  ${D} = [3; ∞[`)] },
      { say: 'Ha a gyök a nevezőben van, a nulla sem jó, hiszen nullával nem oszthatunk. Ilyenkor a gyök alatt szigorúan pozitív kell: x mínusz 3 nagyobb, mint 0.', show: [sor('purple', '2', `g(x) = ${tort('1', '√(x − 3)')}`), rel('x − 3', '&gt;', '0', '+ 3')] },
      { say: 'Hozzáadok 3-at: x nagyobb 3-nál. A 3 itt már nincs benne.', show: rel('x', '&gt;', '3', 'tehát  D<sub>g</sub> = ]3; ∞[') },
    ] },
    // 18
    { kicker: 'Kikötések', title: 'Kikötések: logaritmus és tört', steps: [
      { say: 'Logaritmus következik: a 8 mínusz 2x legyen pozitív.', show: [sor('green', '3', 'h(x) = lg(8 − 2x)'), rel('8 − 2x', '&gt;', '0', '+ 2x')] },
      { say: 'Hozzáadok 2x-et: 8 nagyobb, mint 2x. Osztok 2-vel: 4 nagyobb, mint x, vagyis x kisebb 4-nél.', show: [rel('8', '&gt;', '2x', ': 2'), rel('4', '&gt;', 'x', 'tehát  D<sub>h</sub> = ]−∞; 4[')] },
      { say: 'Végül egy csapda. Az x négyzet mínusz 4 per x mínusz 2 egyszerűsítve x plusz 2. Mégis ki kell venni a 2-t, mert az eredeti törtben ott nulla lenne a nevező! x mínusz 2 nem lehet nulla, hozzáadok 2-t: x nem lehet 2.', show: [sor('red', '4', `k(x) = ${tort(`${N('x')} − 4`, 'x − 2')}`), rel('x − 2', '≠', '0', '+ 2'), rel('x', '≠', '2', 'tehát  D<sub>k</sub> = ℝ \\ {2}')] },
      { say: 'A kikötést mindig az eredeti képletből írd fel, még az egyszerűsítés előtt!', show: eredmeny('A kikötést mindig az <b>eredeti</b> képletből írd fel!') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Add meg a három függvény legbővebb értelmezési tartományát! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Add meg a legbővebb értelmezési tartományt!\na)  f(x) = ${tort('5', '√(4 − x)')}          b)  g(x) = ∛(x − 5) + lg(x + 2)          c)  h(x) = ${tort('1', `${N('x')} + 4`)}` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a gyök a nevezőben van, ezért 4 mínusz x szigorúan pozitív. Hozzáadok x-et: 4 nagyobb, mint x, vagyis x kisebb 4-nél.', show: [rel('4 − x', '&gt;', '0', '+ x          (a) rész)'), rel('4', '&gt;', 'x', `tehát  ${D} = ]−∞; 4[`)] },
      { say: 'A b) részben a köbgyök nem ad kikötést, negatív számnak is van köbgyöke. Csak a logaritmus számít: x plusz 2 pozitív. Kivonok 2-t: x nagyobb mínusz 2-nél.', show: [rel('x + 2', '&gt;', '0', '− 2          (b) rész, köbgyök: nincs kikötés)', { uj: true }), rel('x', '&gt;', '−2', 'tehát  D<sub>g</sub> = ]−2; ∞[')] },
      { say: 'A c) részben a nevező x négyzet plusz 4. Ez legalább 4, sosem nulla. Nincs kikötés!', show: sor('purple', 'c', `${N('x')} + 4 ≥ 4 &gt; 0   ⟶   D<sub>h</sub> = ℝ`) },
      { say: 'Ha a c) részben x egyenlő plusz-mínusz 2-t zártál ki, a mínusz 4-gyel kevertél: x négyzet plusz 4 sosem nulla.', show: jegyzet(`${N('x')} + 4 ≠ ${N('x')} − 4:  az összeg sosem nulla!`) },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: azt hinni, hogy két x-hez nem tartozhat ugyanaz az y. De igen, az x négyzetnél a 2 és a mínusz 2 képe is 4.', show: sor('red', '1', `két x-hez ugyanaz az y: <b>szabad</b>  (${N('2')} = ${N('(−2)')} = 4)`) },
      { say: 'A második: felcseréled a tengelyeket. Az értelmezési tartomány az x tengelyen van.', show: sor('red', '2', 'értelmezési tartomány: x tengely;   értékkészlet: y tengely') },
      { say: 'A harmadik: a gyöknél kizárod a nullát, vagy a nevezőben lévő gyöknél megengeded.', show: sor('red', '3', '√A ⟶ A ≥ 0;      1 / √A ⟶ A &gt; 0') },
      { say: 'A negyedik: az egyszerűsítés után írod fel a kikötést, és elveszítesz egy kizárt számot.', show: sor('red', '4', 'kikötés az <b>eredeti</b> képletből, egyszerűsítés előtt') },
      { say: 'Az ötödik: a logaritmusnál megengeded a nullát. A logaritmus mögött szigorúan pozitív szám áll.', show: sor('red', '5', 'lg A ⟶ A &gt; 0,   nem ≥ 0') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A függvény minden elemhez pontosan egy értéket rendel. Grafikonon ezt a függőleges egyenes próbája mutatja.', show: sor('blue', '1', 'függvény: minden x-hez <b>pontosan egy</b> y   –   függőleges egyenes próbája') },
      { say: 'Az értelmezési tartomány az x tengelyre, az értékkészlet az y tengelyre eső vetület. Teli pont: zárt végpont, üres karika: nyílt.', show: sor('purple', '2', `${D}: x tengely,  ${R}: y tengely;   teli ⟶ [ ],  üres ⟶ ] [`) },
      { say: 'A helyettesítési értéket behelyettesítéssel kapod, zárójellel. A fordított kérdés egy egyenlet.', show: sor('green', '3', 'f(x₀): behelyettesítés;   f(x) = c: egyenlet') },
      { say: 'A legbővebb értelmezési tartománynál: nevező nem nulla, gyök alatt nem negatív, logaritmus mögött pozitív.', show: sor('amber', '4', 'nevező ≠ 0,   gyök alatt ≥ 0,   lg mögött &gt; 0') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
