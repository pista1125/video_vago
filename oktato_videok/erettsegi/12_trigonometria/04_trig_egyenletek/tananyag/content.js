// Érettségi · 12. Trigonometria · 12.4 Trigonometrikus függvények és egyenletek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/12-trigonometria/04-trig-fuggvenyek-egyenletek (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat a párjában van: ../feladatmegoldas. Az egységkör és a radián: 12.2.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak124.js.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak124');

const PI = Math.PI, telj = (e) => ({ ...e, teljes: true });
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 760 });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HPI = [[-2 * PI, '−2π'], [-PI, '−π'], [PI, 'π'], [2 * PI, '2π'], [3 * PI, '3π'], [4 * PI, '4π']];

const TEK = T.tekeres();
const SINJ = T.graf({ from: -0.2, to: 2 * PI + 0.5, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: 0, to: 2 * PI, nev: 'sin x', nevX: 2.15 }],
  pontok: [{ k: 'z', x: 0, y: 0, szin: 'zold' }, { k: 'z', x: PI, y: 0, szin: 'zold' }, { k: 'z', x: 2 * PI, y: 0, szin: 'zold' },
    { k: 'max', x: PI / 2, y: 1, szin: 'piros' }, { k: 'min', x: 3 * PI / 2, y: -1, szin: 'kek' }] });
const COSJ = T.graf({ from: -0.2, to: 2 * PI + 0.5, gorbek: [{ k: 's', f: Math.sin, szin: '#b9a6e8', w: 4, szag: true, from: 0, to: 2 * PI, nev: 'sin x', nevX: 1.95 },
    { k: 'f', f: Math.cos, szin: 'kek', from: 0, to: 2 * PI, nev: 'cos x', nevX: 2.6 }],
  pontok: [{ k: 'z', x: PI / 2, y: 0, szin: 'zold' }, { k: 'z', x: 3 * PI / 2, y: 0, szin: 'zold' },
    { k: 'max', x: 0, y: 1, szin: 'piros' }, { k: 'max', x: 2 * PI, y: 1, szin: 'piros' }, { k: 'min', x: PI, y: -1, szin: 'sarga' }] });
const NYU = T.graf({ from: -0.2, to: 2 * PI + 1, lo: -4.7, hi: 3.7, gorbek: [{ k: 'f', f: Math.cos, szin: 'kek', w: 4, szag: true, from: 0, to: 2 * PI, nev: 'cos x', nevX: 2 * PI },
    { k: 'h', f: (x) => 3 * Math.cos(x), szin: '#b9a6e8', w: 4, from: 0, to: 2 * PI, nev: '3 cos x', nevX: 2 * PI }, { k: 'g', f: (x) => 3 * Math.cos(x) - 1, szin: 'lila', from: 0, to: 2 * PI }],
  pontok: [{ k: 'e', x: 0, y: 2, szin: 'piros' }, { k: 'e', x: 2 * PI, y: 2, szin: 'piros' }, { k: 'e', x: PI, y: -4, szin: 'piros', cimke: '−4', fent: false }] });
const E_SIN = T.egyutt({ fv: 'sin', a: 0.5, aNev: '1/2', gyok: [[30, 'π/6'], [150, '5π/6']] });
const E_NEG = T.egyutt({ fv: 'sin', a: -Math.SQRT1_2, aNev: '−√2/2', gyok: [[225, '5π/4'], [315, '7π/4']] });
const E_COS = T.egyutt({ fv: 'cos', a: -0.5, aNev: '−1/2', gyok: [[120, '2π/3'], [240, '4π/3']] });
const DB = T.graf({ from: -0.2, to: 2 * PI + 0.9, lo: -1.6, hi: 1.6, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: 0, to: 2 * PI, latszik: true }],
  szint: [{ k: 'a', y: 1.35, nev: 'y = 1,35', szin: 'piros', alul: true }, { k: 'b', y: 1, nev: 'y = 1', szin: 'zold', alul: true }, { k: 'c', y: 0.4, nev: 'y = 0,4', szin: 'kek' }],
  pontok: [{ k: 'bp', x: PI / 2, y: 1, szin: 'zold' }, { k: 'cp', x: Math.asin(0.4), y: 0.4, szin: 'kek' }, { k: 'cp', x: PI - Math.asin(0.4), y: 0.4, szin: 'kek' }] });
const PER = T.graf({ from: -2 * PI - 0.2, to: 4 * PI + 1.4, w: 1500, h: 330, oszt: HPI, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: -2 * PI, to: 4 * PI, latszik: true }],
  szint: [{ k: 'a', y: 0.5, nev: 'y = 1/2' }],
  pontok: [0, -1, 1].flatMap((k) => [{ k: 'p' + k, x: PI / 6 + 2 * PI * k, y: 0.5, szin: 'piros' }, { k: 'q' + k, x: 5 * PI / 6 + 2 * PI * k, y: 0.5, szin: 'kek' }]) });
const KER = T.kerek();
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt

module.exports = {
  id: 'erettsegi_12_4_trig_egyenletek',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Trigonometrikus függvények és egyenletek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a szinusz és a koszinusz hullámairól lesz szó, és azokról az egyenletekről, amelyekben szerepelnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy óriáskerék 60 méter magas, és 10 perc alatt fordul körbe. Egy fordulat alatt mennyi ideig vagy 45 méternél magasabban?',
      show: [{ t: 'emoji', e: '🎡', at: 0.1 }, { t: 'iras', text: '60 m magas, 10 perc egy kör', at: 0.3 }, { t: 'iras', text: '45 m fölött: ? perc', at: 0.7 }] },
    { say: 'Tippelj! Két és fél perc, három, vagy több? A videó végére pontosan ki tudod számolni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a két grafikon, az értékkészlet, a szinuszos és a koszinuszos egyenlet, és a periódus.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'sin x és cos x grafikonja', szo: 'grafikon' }, { html: 'Értékkészlet', szo: 'értékkészlet' },
        { html: 'sin x = a és cos x = a', szo: 'szinuszos' }, { html: 'Periódus', szo: 'periódus' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.4', title: 'Trigonometrikus függvények és egyenletek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kell tudnod középszinten?', steps: [
      { say: 'Középszinten három dolgot kérhetnek. Az első: a szinusz- és a koszinuszfüggvény grafikonja, és ami arról leolvasható.', show: sor('blue', '1', 'sin x és cos x <b>grafikonja</b>: zérushely, maximum, minimum, periódus') },
      { say: 'A második: kiszámolni egy függvényértéket, vagy megadni az értékkészletet. Ilyen volt 2021 májusában az első rész 11. feladata.', show: sor('purple', '2', 'függvényérték, <b>értékkészlet</b>      (2021. május, 11. feladat)') },
      { say: 'A harmadik: megoldani egy egyszerű egyenletet, például szinusz x egyenlő egy ketted, egy megadott intervallumon.', show: sor('green', '3', '<b>sin x = a</b> és <b>cos x = a</b> megoldása, például a [0; 2π] intervallumon') },
      { say: 'Az egységkört a 12.2-es videóból ismered: a pont vízszintes koordinátája a koszinusz, a függőleges a szinusz. Ma erre építünk.', show: kiemelt('blue', 'Az egységkörből hozod', 'P(cos α; sin α):   a <b>magasság</b> a szinusz, a <b>vízszintes</b> koordináta a koszinusz.   180° = π radián') },
      { say: 'A leggyakoribb pontvesztés: a számológép csak egy megoldást ad, pedig általában kettő van.', show: jegyzet('A számológép egy szöget ad, de általában két megoldás van!') },
    ] },
    // 3
    { kicker: 'A szinuszgörbe', title: 'Tekerjük le az egységkört!', steps: [
      { say: 'Indítsunk el egy pontot az egységkörön, és figyeljük a magasságát! Jobbra felmérjük a szöget, fölé a pont magasságát.',
        show: telj(A.abra('t', TEK, 'balra az egységkör, jobbra a koordináta-rendszer')) },
      { say: 'Az első negyedkörben a pont emelkedik, 90 foknál, vagyis pí per 2-nél a legmagasabb: 1. Utána süllyed, és 180 foknál visszaér a 0 magasságra.',
        show: cs('t', { mutat: ['t0', 't1', 't2', 't3', 't4', 't5', 't6'] }) },
      { say: 'A kör alsó felén a magasság negatív. 270 foknál mínusz 1, aztán a pont visszaér oda, ahonnan indult.',
        show: cs('t', { mutat: ['t7', 't8', 't9', 't10', 't11', 't12'] }) },
      { say: 'Kösd össze a pontokat: ez a szinuszfüggvény grafikonja. Egy teljes kör egy teljes hullám.', show: [cs('t', { mutat: ['f'] }), sor('purple', '→', 'x: a szög <b>radiánban</b>,   sin x: a pont <b>magassága</b>')] },
      { say: 'Ha tovább forgatod a pontot, minden ismétlődik. Ezért a függvény periodikus, a periódusa 2 pí, fokban 360.', show: kiemelt('blue', 'Periódus', 'sin (x + 2π) = sin x   minden x-re,   a periódus <b>2π</b> (360°)') },
    ] },
    // 4
    { kicker: 'A szinuszgörbe', title: 'A sin x függvény tulajdonságai', steps: [
      { say: 'Olvassuk le a tulajdonságokat a 0-tól 2 pí-ig tartó szakaszon! A függvény minden valós számra értelmezett, az értékei mínusz 1 és 1 közé esnek.',
        show: [GR('s', SINJ, 'a szinuszfüggvény egy periódusa'), cs('s', { mutat: ['f'] }), sor('blue', '1', 'ÉT: ℝ      ÉK: [−1; 1]')] },
      { say: 'Zérushelyek ott vannak, ahol a görbe az x tengelyt metszi: 0, pí és 2 pí. Általánosan a pí egész számú többszörösei.',
        show: [cs('s', { mutat: ['z'] }), sor('green', '2', 'zérushelyek: 0, π, 2π   (kπ, k ∈ ℤ)')] },
      { say: 'A maximum 1, ezt pí per 2-nél veszi fel.', show: [cs('s', { mutat: ['max'] }), sor('red', '3', 'maximum: 1,   helye x = π/2')] },
      { say: 'A minimum mínusz 1, a helye 3 pí per 2.', show: [cs('s', { mutat: ['min'] }), sor('blue', '4', 'minimum: −1,   helye x = 3π/2')] },
      { say: 'Vázlathoz elég ez az öt pont. A ritmusa: közép, fel, közép, le, közép.', show: telj(eredmeny('0  →  1  →  0  →  −1  →  0      „közép – fel – közép – le – közép”')) },
      { say: 'Vigyázz a szavakra! A maximum helye pí per 2, a maximum értéke 1. A kettőt nem szabad összecserélni.', show: telj(jegyzet('maximum <b>helye</b>: x = π/2      maximum <b>értéke</b>: 1')) },
    ] },
    // 5
    { kicker: 'A koszinuszgörbe', title: 'A cos x függvény', steps: [
      { say: 'A koszinusz ugyanilyen hullám, csak máshol indul. A 0 szögnél a pont jobb szélen van, a koszinusz 1. A görbe tehát fentről indul.',
        show: [GR('c', COSJ, 'a koszinuszfüggvény egy periódusa'), cs('c', { mutat: ['f'] }), sor('blue', '1', 'cos 0 = 1:   felülről indul')] },
      { say: 'Az értékkészlet és a periódus ugyanaz, mint a szinusznál. A zérushelyek pí per 2 és 3 pí per 2.', show: [cs('c', { mutat: ['z'] }), sor('green', '2', 'zérushelyek: π/2, 3π/2')] },
      { say: 'Maximuma 0-nál és 2 pí-nél van, a minimuma pí-nél.', show: [cs('c', { mutat: ['max', 'min'] }), sor('red', '3', 'max. helye: 0, 2π      min. helye: π')] },
      { say: 'Rajzoljuk mellé a szinuszt! A két görbe egybevágó: a koszinusz a szinusz pí per 2-vel balra tolva.', show: [cs('c', { mutat: ['s'] }), sor('purple', '4', 'cos x = sin (x + π/2)')] },
      { say: 'Hogyan ismered fel, melyik melyik? Nézd meg a 0 helyet! Ha 0 az érték, szinusz, ha 1, koszinusz.', show: telj(jegyzet('Az x = 0 helyen döntsd el: sin 0 = <b>0</b>,   cos 0 = <b>1</b>')) },
      { say: 'A koszinuszgörbe az y tengelyre szimmetrikus, ezért páros függvény. A szinuszgörbe az origóra szimmetrikus, az páratlan.', show: telj(sor('amber', '5', 'cos (−x) = cos x   (páros)            sin (−x) = −sin x   (páratlan)')) },
    ] },
    // 6
    { kicker: 'Értékkészlet', title: 'Nyújtás és eltolás: 3 cos x − 1', steps: [
      { say: 'Mi az értékkészlete a 3 koszinusz x mínusz 1 függvénynek? Induljunk a koszinuszból: az értékei mínusz 1 és 1 közt vannak. Szorozzunk mindent 3-mal!',
          show: [GR('n', NYU, 'a cos x grafikonja, majd a 3 cos x − 1 grafikonja'), cs('n', { mutat: ['f'] }), lev('−1', 'cos x ≤ 1', '· 3', { jel: '≤' })] },
      { say: 'A 3-as szorzó függőlegesen háromszorosára nyújtja: mínusz 3 és 3 közé kerül. Most vonjunk ki 1-et!', show: [cs('n', { mutat: ['h'] }), lev('−3', '3 cos x ≤ 3', '− 1', { jel: '≤' })] },
      { say: 'A mínusz 1 az egészet eggyel lejjebb tolja: mínusz 4 és 2 közé.', show: [cs('n', { mutat: ['g', 'e'] }), lev('−4', EGY('3 cos x − 1 ≤ 2'), null, { jel: '≤' })] },
      { say: 'Az értékkészlet a mínusz 4-től 2-ig tartó zárt intervallum. A maximum helye és a periódus nem változott, mert csak függőlegesen mozgattunk.', show: valasz('ÉK = <b>[−4; 2]</b>') },
      { say: 'Általánosan: b mínusz a és b plusz a között van, ha a pozitív.', show: telj(kiemelt('blue', '<span style="text-transform:none">a · sin x + b  és  a · cos x + b   (a &gt; 0)</span>', 'értékkészlet: [b − a; b + a]      periódus: 2π marad')) },
    ] },
    // 7
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Értékek és helyek', steps: [
      { say: 'Most te jössz! Az f függvény 2 szinusz x plusz 3, a 0-tól 2 pí-ig tartó intervallumon. Mi az értékkészlete, és hol veszi fel a maximumát? Mennyi f a 7 pí per 6 helyen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
          show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'f(x) = 2 sin x + 3,  x ∈ [0; 2π]:   a) ÉK = ?   b) maximumhely?   c) f(7π/6) = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'A szinusz mínusz 1 és 1 közt van, a kétszerese mínusz 2 és 2 közt. Hozzáadunk 3-at: 1 és 5 között.', show: [lev('−2', '2 sin x ≤ 2', '+ 3', { jel: '≤' }), lev('1', '2 sin x + 3 ≤ 5', null, { jel: '≤' })] },
      { say: 'Az értékkészlet tehát 1-től 5-ig tart. A legnagyobb érték ott van, ahol a szinusz 1: pí per 2-nél.', show: sor('blue', 'ab', 'ÉK = [1; 5]      maximum helye: x = π/2,   értéke: 5') },
      { say: 'A 7 pí per 6 az 210 fok. A szinusza mínusz egy ketted, ezért a függvényérték mínusz 1 plusz 3, az 2.', show: [lev('f(7π/6)', '2 · (−1/2) + 3', null, { tone: 'green' }), lev('f(7π/6)', '−1 + 3 = <b>2</b>', null, { tone: 'green' })] },
      { say: 'Ha a c) részben 3,13 jött ki, a számológéped fok módban volt. A pí-s szög radián!', show: jegyzet('3,13? A gép fok módban volt! A 7π/6 <b>radián</b> (= 210°).') },
    ] },
    // 8
    { kicker: 'Szinuszos egyenlet', title: 'Az első egyenlet: sin x = 1/2', steps: [
      { say: 'Oldjuk meg: szinusz x egyenlő egy ketted, a 0 és 2 pí közötti intervallumon! Rajzoljuk egymás mellé az egységkört és a grafikont!',
        show: telj(A.abra('e', E_SIN, 'egységkör és a szinuszgörbe egymás mellett')) },
      { say: 'A szinusz a magasság. Hol van a pont egy ketted magasan? Húzd be az y egyenlő egy ketted vízszintes egyenest! A kört is, a görbét is két pontban metszi.', show: cs('e', { mutat: ['f', 'a'] }) },
      { say: 'Az első metszéspont a jól ismert 30 fok, vagyis pí per 6.', show: [cs('e', { mutat: ['p1', 'g1'] }), sor('blue', '1', 'x₁ = π/6   (30°)      a másik: 180° − 30° = 150°')] },
      { say: 'A második ennek a tükörképe a függőleges tengelyre: 180 mínusz 30, az 150 fok, vagyis 5 pí per 6.', show: [cs('e', { mutat: ['p2', 'g2'] }), valasz('x₁ = <b>π/6</b>,      x₂ = π − π/6 = <b>5π/6</b>')] },
    ] },
    // 9
    { kicker: 'Szinuszos egyenlet', title: 'Recept, és egy nem nevezetes érték', steps: [
      { say: 'A recept: keress egy szöget, amelynek a szinusza a. Ez az alfa, fejből vagy számológéppel. A másik megoldás 180 fok mínusz alfa.',
        show: kiemelt('blue', '<span style="text-transform:none">sin x = a   (−1 &lt; a &lt; 1)</span>', 'x₁ = α      és      x₂ = 180° − α      (radiánban π − α)') },
      { say: 'Próbáljuk ki: szinusz x egyenlő 0,6, a 0 és 360 fok között. Ez nem nevezetes érték, kell a számológép, fok módban: a szinusz mínusz egyedik gomb.', show: lev('sin x', '0,6', 'sin⁻¹') },
      { say: 'A gép 36,87 fokot ad. Ez az alfa, egyben az első megoldás.', show: lev('x₁', '36,87°', null, { jel: '≈' }) },
      { say: 'A gép itt megáll, de te ne állj meg! A másik megoldás 180 mínusz 36,87, az 143,13 fok.', show: lev('x₂', EGY('180° − 36,87° = 143,13°'), null, { jel: '≈', uj: true, tone: 'purple' }) },
      { say: 'Ellenőrizd a másodikat is: szinusz 143,13 fok tényleg 0,6.', show: ELL('sin 143,13° ≈ 0,6 ✓') },
    ] },
    // 10
    { kicker: 'Szinuszos egyenlet', title: 'Ha a jobb oldal negatív', steps: [
      { say: 'Most a jobb oldal negatív: szinusz x egyenlő mínusz gyök 2 per 2, a 0 és 2 pí között.',
        show: telj(A.abra('m', E_NEG, 'egységkör és szinuszgörbe, alul egy vízszintes egyenessel')) },
      { say: 'A számológép itt mínusz 45 fokot ad. Ez jó szög, de nincs a kért intervallumban!', show: [cs('m', { mutat: ['f', 'a'] }), sor('red', '!', 'a gép: −45°   ⟶   nincs a [0°; 360°] intervallumban')] },
      { say: 'Az egységkörön lent kell keresni, a harmadik és a negyedik negyedben. Mindkét helyen 45 fokra vagyunk a vízszintestől.', show: cs('m', { mutat: ['p1+g1', 'p2+g2'] }) },
      { say: 'Az egyik 180 plusz 45, az 225 fok, a másik 360 mínusz 45, az 315 fok. Radiánban 5 pí per 4 és 7 pí per 4.', show: valasz('x₁ = 225° = <b>5π/4</b>,      x₂ = 315° = <b>7π/4</b>') },
    ] },
    // 11
    { kicker: 'Koszinuszos egyenlet', title: 'A koszinuszos egyenlet: cos x = −1/2', steps: [
      { say: 'Jöjjön a koszinusz! Koszinusz x egyenlő mínusz egy ketted. A grafikon ugyanúgy működik: vízszintes egyenes, két metszéspont.',
        show: [telj(A.abra('k', E_COS, 'egységkör függőleges egyenessel, mellette a koszinuszgörbe')), cs('k', { mutat: ['f', 'a'] })] },
      { say: 'Az egységkörön viszont a koszinusz a vízszintes koordináta. Ezért ott függőleges egyenest húzunk, mínusz egy kettednél. Az első megoldás 120 fok.', show: cs('k', { mutat: ['p1', 'g1'] }) },
      { say: 'A második ennek a tükörképe a vízszintes tengelyre: 360 mínusz 120, az 240 fok.', show: [cs('k', { mutat: ['p2', 'g2'] }), valasz('x₁ = <b>2π/3</b> (120°),      x₂ = 2π − 2π/3 = <b>4π/3</b> (240°)')] },
      { say: 'A két receptet ne keverd össze! A szinusznál 180 mínusz alfa a párja, a koszinusznál 360 mínusz alfa.',
        show: sor('purple', '!', 'a másik megoldás:      sin x = a: <b>180° − α</b>            cos x = a: <b>360° − α</b>') },
    ] },
    // 12
    { kicker: 'Hány megoldás?', title: 'Két, egy vagy nulla megoldás', steps: [
      { say: 'Nézzük a 0-tól 2 pí-ig tartó intervallumot! A szinusz x egyenlő 0,4 egyenletnél az egyenes kétszer metszi a görbét.',
        show: [GR('d', DB, 'a szinuszgörbe és három vízszintes egyenes'), cs('d', { mutat: ['c', 'cp'] }), sor('blue', '2', 'sin x = 0,4:   két megoldás')] },
      { say: 'Szinusz x egyenlő 1: az egyenes éppen érinti a hullám tetejét. Csak egy megoldás van, a pí per 2.', show: [cs('d', { mutat: ['b', 'bp'] }), sor('green', '1', 'sin x = 1:   egy, x = π/2')] },
      { say: 'Szinusz x egyenlő 1,35: az egyenes a görbe fölött megy el. Nincs megoldás, mert a szinusz legfeljebb 1.', show: [cs('d', { mutat: ['a'] }), sor('red', '0', 'sin x = 1,35:   nincs megoldás')] },
      { say: 'A 0 kivétel: szinusz x egyenlő 0 a zárt intervallumon három helyen teljesül: 0, pí és 2 pí.', show: sor('amber', '3', 'sin x = 0:   0, π és 2π') },
      { say: 'Döntsd el gyorsan! A 2 koszinusz x egyenlő 3 egyenletnek van megoldása. Ez hamis, mert a koszinusz 1,5 lenne.', show: telj(hamis('A 2 cos x = 3 egyenletnek van megoldása.      (cos x = 1,5 &gt; 1)')) },
      { say: 'A koszinusz x egyenlő mínusz 1 egyenletnek a 0-tól 2 pí-ig tartó intervallumon egy megoldása van. Ez igaz: csak a pí jó.', show: telj(igaz('A cos x = −1 egyenletnek a [0; 2π]-n egy megoldása van.      (x = π)')) },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Egyenletek', steps: [
      { say: 'Most te jössz! Az a) részben: 2 koszinusz x mínusz gyök 3 egyenlő 0, a 0-tól 2 pí-ig. A b) részben: szinusz x egyenlő mínusz 0,3, a 0 és 360 fok között, két tizedesre kerekítve. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
          show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  2 cos x − √3 = 0,   x ∈ [0; 2π]\nb)  sin x = −0,3,   x ∈ [0°; 360°]' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben először rendezd! Hozzáadunk gyök 3-at, aztán osztunk 2-vel: koszinusz x egyenlő gyök 3 per 2.', show: [lev('2 cos x − √3', '0', '+ √3'), lev('2 cos x', '√3', ': 2'), lev('cos x', tort('√3', 2))] },
      { say: 'Az alfa 30 fok, vagyis pí per 6, a párja 360 mínusz 30, az 330 fok: 11 pí per 6.', show: [lev('x₁', 'π/6'), lev('x₂', '2π − π/6 = 11π/6')] },
      { say: 'A b) részben a gép mínusz 17,46 fokot ad. Ez nincs az intervallumban, ezért lent keresünk: 180 plusz 17,46, és 360 mínusz 17,46.',
          show: [lev('sin x', '−0,3', 'sin⁻¹:   −17,46°', { uj: true, tone: 'purple' }), lev('x₁', EGY('180° + 17,46° = 197,46°'), null, { jel: '≈', tone: 'purple' }), lev('x₂', EGY('360° − 17,46° = 342,54°'), null, { jel: '≈', tone: 'purple' })] },
      { say: 'Ha az a) részben 5 pí per 6 volt a másik megoldásod, a szinusz receptjét használtad a koszinuszra.', show: jegyzet('5π/6? Az a sin párja lenne: cos (5π/6) = −√3/2') },
    ] },
    // 14
    { kicker: 'Periódus', title: 'És ha nincs megadva intervallum?', steps: [
      { say: 'Mi történik, ha a szinusz x egyenlő egy ketted egyenletet a valós számok halmazán kell megoldani? A hullám mindkét irányban végtelen.',
        show: telj(A.abra('p', PER, 'a szinuszgörbe három periódusa')) },
      { say: 'Az egyenes minden hullámot kétszer metsz. Itt a két megoldás, amit már ismersz.', show: cs('p', { mutat: ['a', 'p0', 'q0'] }) },
      { say: 'És ugyanezek egy teljes körrel előbb és egy teljes körrel később. Végtelen sok megoldás van!', show: cs('p', { mutat: ['p1+q1', 'p-1+q-1'] }) },
      { say: 'Ezt így írjuk le: pí per 6 plusz k-szor 2 pí, ahol k egész szám. Ezek a pirosak.', show: sor('red', '1', 'x = π/6 + k · 2π,   k ∈ ℤ         (30° + k · 360°)') },
      { say: 'A kékek pedig: 5 pí per 6 plusz k-szor 2 pí.', show: sor('blue', '2', 'x = 5π/6 + k · 2π,   k ∈ ℤ         (150° + k · 360°)') },
      { say: 'Mindig nézd meg, milyen halmazon kérik a megoldást! Ha intervallum van, abból kell az összes, ha nincs, kell a periódus.', show: jegyzet('Intervallum: az összes benne lévő megoldás.   Valós számok: + k · 2π') },
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az óriáskerék', steps: [
      { say: 'És itt a videó eleji kérdés! A kerék 60 méter magas, tehát a sugara 30 méter, a közepe 30 méter magasan van.',
        show: telj(A.abra('w', KER, 'óriáskerék, mellette a magasság az idő függvényében')) },
      { say: 'Az utas a legalsó pontról indul. A magassága 30 mínusz 30-szor koszinusz pí t per 5: ez egy lefelé fordított koszinuszhullám, a periódusa 10 perc.', show: [cs('w', { mutat: ['f'] }), sor('blue', '1', `h(t) = 30 − 30 · cos ${tort('2πt', '10')}      (t percben, h méterben)`)] },
      { say: 'Hol van 45 méteren? Húzzuk be a vízszintes egyenest! A magasság 45, mindkét oldalból kivonunk 30-at.', show: [cs('w', { mutat: ['v'] }), lev(`30 − 30 · cos ${tort('2πt', '10')}`, '45', '− 30')] },
      { say: 'Osztunk mínusz 30-cal, így a koszinusz mínusz egy ketted.', show: [lev(`−30 · cos ${tort('2πt', '10')}`, '15', ': (−30)'), lev(`cos ${tort('2πt', '10')}`, `−${tort(1, 2)}`)] },
      { say: 'Ezt már megoldottuk: a szög 120 és 240 fok. A kerék tetején tehát egy 120 fokos ív van 45 méter fölött, a teljes kör harmada.', show: [cs('w', { mutat: ['p', 'iv', 'g1+g2', 'ivg'] })] },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A fejtörő válasza', steps: [
      { say: 'Számoljuk ki az időket! 120 fok a teljes kör harmada: ezt 10 harmad perc alatt teszi meg. 240 fok a kétharmada: 20 harmad perc.', show: [lev('t₁', `${tort(120, 360)} · 10 = ${tort(10, 3)} perc`), lev('t₂', `${tort(240, 360)} · 10 = ${tort(20, 3)} perc`)] },
      { say: 'A kettő között vagyunk 45 méter fölött. A különbség 10 harmad perc, körülbelül 3,3 perc, vagyis 3 perc 20 másodperc.', show: valasz(`${tort(20, 3)} − ${tort(10, 3)} = <b>${tort(10, 3)} ≈ 3,3 perc</b>   (3 perc 20 mp)`) },
      { say: 'Sokan két és fél percet tippelnek, mert a felső negyed magasságról van szó. De a kerék tetején a magasság lassan változik, ezért ott több időt töltesz.', show: jegyzet('A felső negyed <b>magasság</b> nem negyed <b>idő</b>, hanem harmad!') },
      { say: 'Ellenőrzés: 10 harmad percnél a magasság 30 mínusz 30-szor mínusz egy ketted, az 45 méter.', show: ELL('h(10/3) = 30 − 30 · cos 120° = 30 + 15 = 45 m ✓') },
      { say: 'Minden, ami körbejár vagy hullámzik, így írható le: az árapály, a nappalok hossza, a hang, a váltóáram.', show: sor('amber', '🌊', 'szinuszhullám: árapály, nappalok hossza, hang, váltóáram') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Tipikus hibák és összefoglalás', steps: [
      { say: 'Három hibát kerülj el! Az első: csak a számológép egyetlen megoldását írod le.', show: sor('red', '1', 'sin x = 1/2:   nemcsak 30°, hanem <b>150°</b> is!') },
      { say: 'A második: összekevered a két párt. A szinusznál 180 mínusz alfa, a koszinusznál 360 mínusz alfa.', show: sor('red', '2', 'sin:   α  és  180° − α            cos:   α  és  360° − α') },
      { say: 'A harmadik: nem veszed észre, hogy nincs megoldás, mert a jobb oldal nagyobb 1-nél, vagy kisebb mínusz 1-nél.', show: sor('red', '3', 'cos x = 1,5   ⟶   nincs megoldás') },
      { say: 'És amit vigyél magaddal: mindkét függvény értékkészlete mínusz 1-től 1-ig tart, a periódusuk 2 pí.', show: sor('blue', '✓', 'sin x, cos x:   ÉK = [−1; 1],   periódus 2π   (360°)') },
      { say: 'Egyenletnél rajzolj! Egységkör vagy grafikon, vízszintes egyenes, metszéspontok.', show: sor('green', '✓', 'rendezés  →  rajz  →  α  →  a párja  →  benne van az intervallumban?') },
      { say: 'A következő videóban feladatokat oldunk meg, lesz köztük egy kikötő is, ahol az árapály dönti el, mikor futhat be a hajó. Ügyes voltál, szia!', show: eredmeny('Rajzolj, és keresd meg a másik megoldást is! 💪') },
    ] },
  ],
};
