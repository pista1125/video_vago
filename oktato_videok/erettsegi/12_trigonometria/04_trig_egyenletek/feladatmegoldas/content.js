// Érettségi · 12. Trigonometria · 12.4 Trigonometrikus függvények és egyenletek · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) középszintű feladat 2020–2026 között csak egy van: 2021. máj. I. rész, 11. (2 p); a többi saját, érettségi szintű
// „Gyakorló feladat” (forrás és pont nélkül). Párja: ../tananyag. A tananyag példáit nem ismétli.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak124.js.
const { sor, igaz, hamis, feladat, pontok, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak124');

const PI = Math.PI, RAD = T.RAD, telj = (e) => ({ ...e, teljes: true });
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt
const N = (x) => `${x}<sup>2</sup>`;
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 760 });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const FOK = [[90, '90°'], [180, '180°'], [270, '270°'], [360, '360°']].map(([v, s]) => [v * RAD, s]);

const F1 = T.graf({ from: -0.2, to: 2 * PI + 0.5, lo: -2.6, hi: 2.6, gorbek: [{ k: 's', f: Math.sin, szin: '#9db8ff', w: 4, from: 0, to: 2 * PI, nev: 'sin x', nevX: 1.75 },
    { k: 'e', f: (x) => Math.sin(x + PI), szin: 'kek', w: 4, szag: true, from: 0, to: 2 * PI }, { k: 'f', f: (x) => 2 * Math.sin(x + PI), szin: 'lila', from: 0, to: 2 * PI }],
  vonalak: [{ k: 'p', x1: PI / 2, y1: 0, x2: PI / 2, y2: -2, szin: 'piros' }], pontok: [{ k: 'p', x: PI / 2, y: -2, szin: 'piros', cimke: '(π/2; −2)', fent: false }] });
const F2 = T.graf({ from: -2 * PI - 0.2, to: PI + 0.8, w: 800, oszt: [[-2 * PI, '−2π'], [-3 * PI / 2, '−3π/2'], [-PI, '−π'], [-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π']],
  gorbek: [{ k: 'f', f: Math.cos, szin: 'kek', from: -2 * PI, to: PI }],
  resz: [{ k: 'n', f: Math.cos, x1: -PI, x2: 0 }],
  pontok: [-1.5, -0.5, 0.5].map((v) => ({ k: 'z', x: v * PI, y: 0, szin: 'zold' })).concat([-2, 0].map((v) => ({ k: 'max', x: v * PI, y: 1, szin: 'piros' })), [-1, 1].map((v) => ({ k: 'min', x: v * PI, y: -1, szin: 'sarga' }))) });
const F3 = T.graf({ from: -PI - 0.2, to: 2 * PI + 0.6, w: 720, h: 460, oszt: [[-180, '−180°'], [180, '180°'], [360, '360°']].map(([v, s]) => [v * RAD, s]),
  gorbek: [{ k: 's', f: Math.sin, szin: 'lila', from: -PI, to: 2 * PI, nev: 'sin x', nevX: PI / 2 + 0.4, latszik: true }, { k: 'c', f: Math.cos, szin: 'kek', from: -PI, to: 2 * PI, nev: 'cos x', nevX: 2.45, latszik: true }] });
const F4 = T.graf({ from: -0.2, to: 2 * PI + 0.5, w: 720, h: 440, lo: -1.8, hi: 1.8, oszt: FOK, gorbek: [{ k: 's', f: Math.sin, szin: 'lila', w: 4, from: 0, to: 2 * PI }, { k: 'c', f: Math.cos, szin: 'kek', w: 4, from: 0, to: 2 * PI },
    { k: 'o', f: (x) => Math.sin(x) + Math.cos(x), szin: 'piros', from: 0, to: 2 * PI }], pontok: [{ k: 'm', x: PI / 4, y: Math.SQRT2, szin: 'piros', cimke: '≈ 1,41', fent: true }] });
const E5A = T.egyutt({ fv: 'sin', a: Math.sqrt(3) / 2, aNev: '√3/2', gyok: [[60, 'π/3'], [120, '2π/3']], nevX: 240 });
const E5B = T.egyutt({ fv: 'cos', a: -Math.SQRT1_2, aNev: '−√2/2', gyok: [[135, '3π/4'], [225, '5π/4']], H: 385 });
const F6 = T.graf({ from: -0.2, to: 2 * PI + 0.9, lo: -0.8, hi: 5.8, oszt: FOK.filter((v) => v[1] === '180°' || v[1] === '360°'), gorbek: [{ k: 'f', f: (x) => 3 - 2 * Math.cos(x), szin: 'lila', from: 0, to: 2 * PI }],
  szint: [{ k: 'a', y: 4, nev: 'y = 4' }], gyok: [{ k: 'g', x: 2 * PI / 3, y: 4, nev: '120°' }, { k: 'g', x: 4 * PI / 3, y: 4, nev: '240°' }],
  pontok: [{ k: 'max', x: PI, y: 5, szin: 'piros', cimke: '5' }, { k: 'min', x: 0, y: 1, szin: 'kek' }, { k: 'min', x: 2 * PI, y: 1, szin: 'kek', cimke: '1' }] });
const F7 = T.graf({ from: -0.2, to: 2 * PI + 0.9, lo: -1.7, hi: 3.8, h: 460, oszt: FOK, gorbek: [{ k: 'f', f: (x) => 2 * Math.sin(x) + 1, szin: 'lila', from: 0, to: 2 * PI, latszik: true }],
  szint: [{ k: 'k', y: 1, nev: 'y = 1' }],
  pontok: [{ k: 'max', x: PI / 2, y: 3, szin: 'piros', cimke: '3', latszik: true }, { k: 'min', x: 3 * PI / 2, y: -1, szin: 'kek', cimke: '−1', fent: false, latszik: true }],
  gyok: [{ k: 'z', x: 7 * PI / 6, y: 0, nev: '210°', fent: true, dx: 12 }, { k: 'z', x: 11 * PI / 6, y: 0, nev: '330°', fent: true, dx: -26 }] });
const KIK = T.graf({ from: -0.4, to: 13.4, lo: 0, hi: 8, w: 800, h: 480, xnev: ' ', ynev: ' ', oszt: [[3, '3'], [6, '6'], [9, '9'], [12, '12']],
  gorbek: [{ k: 'f', f: (t) => 5 + 2 * Math.sin(30 * t * RAD), szin: 'kek', from: 0, to: 12 }], szint: [{ k: 'a', y: 6, nev: '6 m' }],
  resz: [{ k: 'iv', f: (t) => 5 + 2 * Math.sin(30 * t * RAD), x1: 1, x2: 5 }], koz: [{ k: 'iv', x1: 1, x2: 5 }], gyok: [{ k: 'g', x: 1, y: 6, nev: '1' }, { k: 'g', x: 5, y: 6, nev: '5' }],
  pontok: [{ k: 'max', x: 3, y: 7, szin: 'piros', cimke: '7 m' }, { k: 'min', x: 9, y: 3, szin: 'sarga', cimke: '3 m', fent: false }] });
const F9 = T.graf({ from: -0.2, to: 2 * PI + 0.9, oszt: FOK, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: 0, to: 2 * PI }], szint: [{ k: 'b', y: 0.5, nev: 'y = 1/2' }],
  pontok: [0, 1, 2].map((v) => ({ k: 'z', x: v * PI, y: 0, szin: 'kek' })), gyok: [{ k: 'g', x: PI / 6, y: 0.5, nev: '30°' }, { k: 'g', x: 5 * PI / 6, y: 0.5, nev: '150°', dx: -14 }] });

module.exports = {
  id: 'erettsegi_12_4_trig_egyenletek_feladatmegoldas',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Trigonometrikus függvények és egyenletek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most trigonometrikus függvényeken és egyenleteken gyakorolunk, nyolc feladattal, egyre nehezebbekkel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A szinusz legnagyobb értéke 1, a koszinuszé is 1. Van-e olyan szög, amelynél a kettő összege 2?',
      show: [{ t: 'iras', text: 'sin x + cos x = 2 ?', at: 0.5 }, { t: 'emoji', e: '🤔', at: 0.85 }] },
    { say: 'A választ a harmadik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz függvényérték és grafikon, igaz-hamis állítások, egyenletek, és egy kikötő, ahol az árapály dönt.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Függvényérték, grafikon', szo: 'függvényérték' }, { html: 'Igaz vagy hamis?', szo: 'igaz-hamis' },
        { html: 'Egyenletek', szo: 'egyenletek' }, { html: 'Árapály a kikötőben', szo: 'kikötő' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.4', title: 'Trigonometrikus függvények és egyenletek – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Helyettesítési érték', steps: [
      KARTYA('Az első feladat 2021 májusából való, 2 pontért. Add meg az f x egyenlő 2-szer szinusz x plusz pí függvény helyettesítési értékét, ha x egyenlő pí per 2!',
        1, 1, '2021. május · I. rész, 11. feladat', 2, `Adja meg a valós számok halmazán értelmezett   f(x) = 2 · sin (x + π)   függvény helyettesítési értékét, ha   x = ${tort('π', 2)}.`),
      { say: 'Az ötlet: írd be az x helyére a pí per 2-t, és először a zárójelet számold ki!', show: kiemelt('amber', 'Ötlet', 'Először a zárójel:   π/2 + π,   utána a szinusz, végül a szorzás.') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Rajzoljuk is le! A halvány görbe a szinusz x. A plusz pí a zárójelben balra tolja pí-vel, a 2-es szorzó kétszeresére nyújtja. Írjuk be a pí per 2-t!',
          show: [GR('a', F1, 'a szinuszgörbe, az eltolt és a kétszeresére nyújtott görbe'), cs('a', { mutat: ['s', 'e', 'f'] }), lev('f(π/2)', EGY('2 · sin (π/2 + π)'))] },
      { say: 'A zárójelben 3 pí per 2 van, ez 270 fok. Ott a pont az egységkör alján van, a szinusz mínusz 1.', show: [cs('a', { mutat: ['p'] }), lev('f(π/2)', EGY('2 · sin (3π/2)')), lev('f(π/2)', '2 · (−1)')] },
      { say: 'A kétszerese mínusz 2, ez a helyettesítési érték.', show: valasz('f(π/2) = <b>−2</b>') },
      { say: 'Ez 2 pont. Az első részben csak a végeredményt kell beírni, de a lépéseket azért írd le magadnak!', show: pontok('összesen 2 pont') },
      { say: 'A tipikus hiba: a számológép fok módban van. Ilyenkor a szinusz 4,71 fokot számolja, és 0,16 jön ki. Radián módba kell kapcsolni!', show: telj(jegyzet('0,16 jött ki? A géped fok módban van: a 3π/2 ≈ 4,71 itt radián!')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A koszinuszgörbe leolvasása', steps: [
      KARTYA('A második, gyakorló feladat. Az f x egyenlő koszinusz x függvényt a mínusz 2 pí-től pí-ig tartó intervallumon nézzük. Add meg a zérushelyeit, a maximum- és a minimumhelyeit, és egy olyan intervallumot, ahol szigorúan nő!',
        2, 1, GY, null, 'Adott az f(x) = cos x függvény a [−2π; π] zárt intervallumon.\na)  Add meg f zérushelyeit!      b)  Add meg a maximum- és a minimumhelyeit!\nc)  Adj meg egy olyan intervallumot, amelyen f szigorúan monoton nő!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Vázold a görbét! A 0-nál 1 az értéke, és mindkét irányban ugyanúgy hullámzik, hiszen a koszinusz páros függvény.',
        show: [GR('b', F2, 'a koszinuszgörbe a mínusz 2π-től π-ig', 800), cs('b', { mutat: ['f'] })] },
      { say: 'A zérushelyek: ahol a görbe metszi az x tengelyt. Mínusz 3 pí per 2, mínusz pí per 2, és pí per 2.', show: [cs('b', { mutat: ['z'] }), sor('green', 'a', '−3π/2,   −π/2   és   π/2')] },
      { say: 'Maximuma mínusz 2 pí-nél és 0-nál van, minimuma mínusz pí-nél és pí-nél.', show: [cs('b', { mutat: ['max', 'min'] }), sor('red', 'b', 'max. helye: −2π, 0\nmin. helye: −π, π')] },
      { say: 'Szigorúan nő a minimumtól a következő maximumig: mínusz pí-től 0-ig.', show: [cs('b', { mutat: ['n'] }), sor('purple', 'c', 'nő:   [−π; 0]')] },
      { say: 'A három válasz együtt.', show: telj(valasz('a) <b>−3π/2, −π/2, π/2</b>     b) max: <b>−2π, 0</b>;  min: <b>±π</b>     c) <b>[−π; 0]</b>')) },
      { say: 'A tipikus hiba: kimarad az intervallum végpontja. A zárt intervallumnak a mínusz 2 pí és a pí is eleme!', show: telj(jegyzet('A zárt intervallum végpontjai is számítanak: −2π maximumhely, π minimumhely.')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Igaz vagy hamis?', steps: [
      KARTYA('A harmadik, gyakorló feladat: négy állítás a szinusz- és a koszinuszfüggvényről. Döntsd el mindegyikről, hogy igaz vagy hamis!',
        3, 1, GY, null, 'Igaz vagy hamis?\nA)  A sin x függvény periódusa 180°.      B)  A cos x függvény értékkészlete [−1; 1].\nC)  A sin x = 1,5 egyenletnek két megoldása van a [0°; 360°] intervallumon.\nD)  A cos x függvény grafikonja szimmetrikus az y tengelyre.'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Itt a két görbe. Az A állítás a szinusz periódusáról szól. 180 fokonként 0 az értéke, de először felfelé, aztán lefelé megy! A teljes hullám 360 fok, tehát az állítás hamis.',
        show: [GR('c', F3, 'a szinusz- és a koszinuszgörbe', 720), hamis('A)  sin x periódusa 180°')] },
      { say: 'A B állítás: a koszinusz mínusz 1 és 1 között minden értéket felvesz. Ez igaz.', show: igaz('B)  cos x: ÉK = [−1; 1]') },
      { say: 'A C állítás: a szinusz soha nem lehet 1,5, tehát nincs megoldás. Az állítás hamis.', show: hamis('C)  sin x = 1,5: két megoldás') },
      { say: 'A D állítás: a koszinuszgörbe az y tengelyre tükrös, mert páros függvény. Ez igaz.', show: igaz('D)  cos x tükrös az y tengelyre') },
      { say: 'A tipikus hiba az A-nál: a zérushelyek távolsága 180 fok, de az nem a periódus.', show: telj(jegyzet('Periódus: a <b>teljes</b> hullám hossza (360°), nem két zérushely távolsága!')) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: sin x + cos x = 2?', steps: [
      { say: 'És itt a videó eleji kérdés! Az összeg csak akkor lehetne 2, ha a szinusz és a koszinusz egyszerre lenne 1.',
        show: [GR('d', F4, 'a szinusz- és a koszinuszgörbe, meg az összegük', 720), cs('d', { mutat: ['s', 'c'] }), sor('blue', '1', '2 = 1 + 1:   mindkettő 1 kellene')] },
      { say: 'A szinusz 90 foknál 1, de ott a koszinusz 0. A koszinusz 0 foknál 1, de ott a szinusz 0. Egyszerre soha.', show: sor('purple', '2', 'sin 90° = 1, de cos 90° = 0\ncos 0° = 1, de sin 0° = 0') },
      { say: 'Tehát ilyen szög nincs. Az összeg legnagyobb értéke 45 foknál gyök 2, körülbelül 1,41.', show: [cs('d', { mutat: ['o', 'm'] }), valasz('ilyen szög <b>nincs</b>')] },
      { say: 'A tanulság: két függvény maximumát nem lehet csak úgy összeadni, ha nem ugyanott vannak.', show: telj(jegyzet('Az összeg legnagyobb értéke √2 ≈ 1,41,   45°-nál: √2/2 + √2/2')) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Két egyenlet radiánban', steps: [
      KARTYA('A negyedik, gyakorló feladat. Oldd meg a 0-tól 2 pí-ig tartó intervallumon! Az a) rész: 2 szinusz x egyenlő gyök 3. A b) rész: gyök 2-ször koszinusz x plusz 1 egyenlő 0.',
        4, 2, GY, null, 'Oldd meg az egyenleteket a [0; 2π] intervallumon!\na)  2 sin x = √3            b)  √2 · cos x + 1 = 0'),
      { say: 'Az ötlet: először rendezd az egyenletet, hogy az egyik oldalon csak a szinusz vagy a koszinusz maradjon!', show: kiemelt('amber', 'Ötlet', 'Rendezd  sin x = …,  illetve  cos x = …  alakra, aztán rajzolj egységkört!') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a) rész', steps: [
      { say: 'Az a) részben 2-vel osztunk: szinusz x egyenlő gyök 3 per 2. Húzzuk be ezt a magasságot!', show: [telj(A.abra('e', E5A, 'egységkör és szinuszgörbe, vízszintes egyenes')), cs('e', { mutat: ['f', 'a'] }), lev('2 sin x', '√3', ': 2'), lev('sin x', tort('√3', 2))] },
      { say: 'Az első szög 60 fok, vagyis pí per 3. A párja 180 mínusz 60, az 120 fok: 2 pí per 3.', show: [cs('e', { mutat: ['p1+g1', 'p2+g2'] }), valasz('a)   x₁ = <b>π/3</b>,      x₂ = π − π/3 = <b>2π/3</b>')] },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: b) rész', steps: [
      { say: 'A b) részben kivonunk 1-et, aztán osztunk gyök 2-vel.', show: [telj(A.abra('k', E5B, 'egységkör és koszinuszgörbe')), lev('√2 · cos x + 1', '0', '− 1'), lev('√2 · cos x', '−1', ': √2')] },
      { say: 'Koszinusz x egyenlő mínusz 1 per gyök 2, ami gyöktelenítve mínusz gyök 2 per 2.', show: [cs('k', { mutat: ['f', 'a'] }), lev('cos x', `−${tort(1, '√2')} = −${tort('√2', 2)}`)] },
      { say: 'A 45 fok párja a második negyedben 135 fok, vagyis 3 pí per 4. A másik megoldás 360 mínusz 135, az 225 fok: 5 pí per 4.', show: [cs('k', { mutat: ['p1+g1', 'p2+g2'] }), valasz('b)   x₁ = <b>3π/4</b>,      x₂ = 2π − 3π/4 = <b>5π/4</b>')] },
      { say: 'A tipikus hiba: a koszinuszra is a 180 mínusz alfa receptet használják. Mindig nézz rá az egységkörre!', show: jegyzet('cos-nál a pár 2π − α:   π − 3π/4 = π/4 rossz lenne, mert cos (π/4) &gt; 0') },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Értékkészlet és egyenlet együtt', steps: [
      KARTYA('Az ötödik, gyakorló feladat. Az f x egyenlő 3 mínusz 2 koszinusz x függvény a 0 és 360 fok közötti intervallumon. Mi az értékkészlete? Hol veszi fel a 4 értéket? Felveszi-e a 6 értéket?',
        5, 2, GY, null, 'Adott az f(x) = 3 − 2 cos x függvény a [0°; 360°] intervallumon.\na)  Add meg az f értékkészletét!      b)  Mely x értékekre lesz f(x) = 4?\nc)  Van-e olyan x, amelyre f(x) = 6? Válaszodat indokold!'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A 2 koszinusz x mínusz 2 és 2 közé esik. Ha ezt 3-ból kivonjuk, 1 és 5 közötti értékeket kapunk.',
        show: [GR('f', F6, 'a 3 − 2 cos x függvény grafikonja'), cs('f', { mutat: ['f', 'min', 'max'] }), sor('blue', 'a', '−2 ≤ 2 cos x ≤ 2\nÉK = [1; 5]')] },
      { say: 'A b) részben 3 mínusz 2 koszinusz x egyenlő 4. Kivonunk 3-at, aztán osztunk mínusz 2-vel: koszinusz x mínusz egy ketted.', show: [cs('f', { mutat: ['a'] }), lev('3 − 2 cos x', '4', '− 3', { tone: 'purple' }), lev('−2 cos x', '1', ': (−2)', { tone: 'purple' }), lev('cos x', `−${tort(1, 2)}`, null, { tone: 'purple' })] },
      { say: 'Ezt már ismered: 120 fok és 240 fok.', show: [cs('f', { mutat: ['g'] }), lev('x₁', EGY('120°,   x₂ = 240°'), null, { tone: 'purple' })] },
      { say: 'A c) részben a 6 nincs benne az értékkészletben, tehát nincs ilyen x.', show: telj(valasz('a) <b>[1; 5]</b>      b) <b>120°</b> és <b>240°</b>      c) <b>nincs</b>, mert 6 ∉ [1; 5]')) },
      { say: 'A tipikus hiba: a mínusz jel miatt a maximumot rossz helyre teszik. Itt ott a legnagyobb a függvény, ahol a koszinusz a legkisebb: 180 foknál.', show: telj(jegyzet('A −2 megfordítja a hullámot: a maximum 180°-nál van, nem 0°-nál!')) },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Képlet a grafikonról', steps: [
      { say: 'A hatodik, gyakorló feladat. Az ábrán az f x egyenlő a-szor szinusz x plusz b függvény grafikonja látszik. A legnagyobb értéke 3, a legkisebb mínusz 1. Mennyi a és b, ha a pozitív? És hol vannak a zérushelyei? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 2, GY, null, 'Az ábrán az f(x) = a · sin x + b (a &gt; 0) grafikonja.   a) a = ?  b = ?   b) Zérushelyek?')), GR('g', F7, 'szinuszhullám 3-as maximummal és mínusz 1-es minimummal'), SZUNET().show] },
      { say: 'Az ötlet: keresd meg a hullám középvonalát! Félúton van a legkisebb és a legnagyobb érték között.', show: [cs('g', { mutat: ['k'] }), sor('amber', '💡', 'középvonal: b,\nmagasság fölötte: a')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A középvonal a két szélső érték átlaga: 3 plusz mínusz 1, osztva 2-vel, az 1. Tehát b egyenlő 1.',
        show: [GR('h', F7, 'a szinuszhullám és a középvonala'), cs('h', { mutat: ['k'] }), sor('blue', '1', `b = ${tort('3 + (−1)', 2)} = 1`)] },
      { say: 'A középvonaltól a tetejéig 2 egység van, tehát a egyenlő 2.', show: sor('blue', '2', 'a = 3 − 1 = 2') },
      { say: 'A zérushelyekhez: 2 szinusz x plusz 1 egyenlő 0. Kivonunk 1-et, és osztunk 2-vel: szinusz x mínusz egy ketted.', show: [lev('2 sin x + 1', '0', '− 1', { tone: 'purple' }), lev('2 sin x', '−1', ': 2', { tone: 'purple' }), lev('sin x', `−${tort(1, 2)}`, null, { tone: 'purple' })] },
      { say: 'Lent keressük, 30 fokra a vízszintestől: 210 és 330 fok.', show: [cs('h', { mutat: ['z'] }), lev('x₁', EGY('210°,   x₂ = 330°'), null, { tone: 'purple' })] },
      { say: 'Kész is.', show: telj(valasz('a) <b>a = 2,  b = 1</b>            b) <b>210°</b> és <b>330°</b>')) },
      { say: 'Ellenőrzés: 270 foknál 2-szer mínusz 1, plusz 1, az mínusz 1. Megegyezik a rajzzal.', show: telj(ELL('f(90°) = 2 + 1 = 3 ✓      f(270°) = −2 + 1 = −1 ✓')) },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Árapály a kikötőben', steps: [
      KARTYA('A hetedik, gyakorló feladat. Egy kikötőben a víz mélységét méterben az 5 plusz 2-szer szinusz 30 fok szorozva t képlet adja meg, ahol t az éjfél óta eltelt órák száma. Mennyi a legnagyobb és a legkisebb vízmélység? Éjfél és dél között mikor 6 méter mély a víz? Egy hajó csak legalább 6 méteres vízben mozoghat: naponta hány órán át?',
        7, 3, GY, null, 'Egy kikötőben a víz mélysége (méterben)   m(t) = 5 + 2 · sin (30° · t),   ahol t az éjfél óta eltelt órák száma (0 ≤ t ≤ 24).\na)  Mennyi a legnagyobb és a legkisebb vízmélység?\nb)  Éjfél és dél között mikor 6 m mély a víz?\nc)  Egy hajó csak legalább 6 m mély vízben mozoghat. Naponta hány órán át teheti ezt meg?'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: a) rész', steps: [
      { say: 'Rajzoljuk le az éjféltől délig tartó 12 órát! A szinusz mínusz 1 és 1 között van, a mélység tehát 3 és 7 méter között.',
        show: [GR('i', KIK, 'a vízmélység az idő függvényében, éjféltől délig', 800), cs('i', { mutat: ['f', 'max', 'min'] }), sor('blue', 'a', '5 + 2 = 7 m,   5 − 2 = 3 m')] },
      { say: 'A b) részben a mélység 6 méter. Húzzuk be a 6 méteres vízszintes egyenest: két helyen metszi a görbét. Számoljuk ki, mikor!', show: [cs('i', { mutat: ['a'] }), sor('purple', 'b', 'm(t) = 6:   két metszéspont')] },
      { say: 'A legmélyebb víz tehát 7, a legsekélyebb 3 méteres.', show: telj(valasz('a) legnagyobb: <b>7 m</b>,   legkisebb: <b>3 m</b>')) },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: b) rész', steps: [
      { say: 'Írjuk fel az egyenletet! A mélység 6. Kivonunk 5-öt, aztán osztunk 2-vel.', show: [lev('5 + 2 · sin (30° · t)', '6', '− 5'), lev('2 · sin (30° · t)', '1', ': 2')] },
      { say: 'A szinusz egy ketted. Ilyen szöget kettőt ismersz: a 30 és a 150 fokot.', show: lev('sin (30° · t)', tort(1, 2)) },
      { say: 'Az első esetben a szög, vagyis a 30 fokszor t, egyenlő 30 fokkal. Osztunk 30 fokkal: t egyenlő 1, hajnali 1 óra.', show: [lev('30° · t', '30°', ': 30°', { uj: true, tone: 'green' }), lev('t', '<b>1</b>', null, { tone: 'green' })] },
      { say: 'A második esetben 30 fokszor t egyenlő 150 fok. Megint osztunk: t egyenlő 5, hajnali 5 óra.', show: [lev('30° · t', '150°', ': 30°', { uj: true, tone: 'purple' }), lev('t', '<b>5</b>', null, { tone: 'purple' })] },
      { say: 'Figyelj: itt nem x az ismeretlen szög, hanem a 30 fokszor t. Először a szöget keresd meg, utána az időt!', show: telj(jegyzet('Előbb a <b>teljes szöget</b> keresd (30° · t), utána oszd 30°-kal!')) },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: c) rész', steps: [
      { say: 'A c) részben a grafikonnak az a darabja kell, amely a 6 méteres egyenes fölött van. Ez 1 órától 5 óráig tart, 4 óra.',
        show: [GR('j', KIK, 'a 6 méternél mélyebb víz időszaka kiemelve', 800), cs('j', { mutat: ['f', 'a', 'g', 'iv'] }), sor('blue', 'c', '1 órától 5 óráig: 4 óra')] },
      { say: 'Mennyi a periódus? Akkor ér körbe a szög, ha 30 fokszor t egyenlő 360 fok. Osztunk 30 fokkal: 12 óránként.', show: [lev('30° · t', '360°', ': 30°', { tone: 'purple' }), lev('t', '12 óra', null, { tone: 'purple' })] },
      { say: 'Egy napban két ilyen hullám van, tehát kétszer 4, az 8 óra.', show: sor('purple', '→', '2 · 4 óra = 8 óra') },
      { say: 'A válaszok.', show: telj(valasz('a) <b>7 m</b>, <b>3 m</b>      b) <b>1</b> és <b>5 órakor</b>      c) naponta <b>8 óra</b>')) },
      { say: 'Ellenőrzés: 3 órakor, a két időpont között középen a víz 7 méter, tehát tényleg ez a mélyebb szakasz.', show: telj(ELL('m(1) = 5 + 2 · 0,5 = 6 ✓      m(3) = 5 + 2 · 1 = 7 ≥ 6 ✓')) },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Szinusz a négyzeten', steps: [
      KARTYA('A nyolcadik, a legnehezebb gyakorló feladat. Oldd meg a 0 és 360 fok közötti intervallumon: 2 szinusz négyzet x egyenlő szinusz x!',
        8, 3, GY, null, `Oldd meg az egyenletet a [0°; 360°] intervallumon!      2 ${N('sin')} x = sin x`),
      { say: 'Az ötlet: ez a szinuszra nézve másodfokú egyenlet. Rendezd nullára, és emelj ki szinusz x-et!', show: kiemelt('amber', 'Ötlet', 'Olyan, mint a 2y² = y:   rendezd nullára, és emelj ki!') },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Nullára rendezünk: kivonunk szinusz x-et, aztán kiemeljük. Szinusz x szorozva 2 szinusz x mínusz 1, egyenlő 0.',
          show: [telj(lev(`2 ${N('sin')} x`, 'sin x', '− sin x')), telj(lev(`2 ${N('sin')} x − sin x`, '0', 'kiemelés')), telj(lev('sin x · (2 sin x − 1)', '0'))] },
      { say: 'Egy szorzat akkor 0, ha valamelyik tényezője 0. Az első eset: szinusz x egyenlő 0. Ez 0, 180 és 360 fok.', show: [GR('l', F9, 'a szinuszgörbe a két vízszintes egyenessel'), cs('l', { mutat: ['f', 'z'] }), sor('blue', '1', 'sin x = 0:   0°, 180°, 360°')] },
      { say: 'A második eset: 2 szinusz x mínusz 1 egyenlő 0. Hozzáadunk 1-et, osztunk 2-vel: szinusz x egyenlő egy ketted.', show: [cs('l', { mutat: ['b'] }), lev('2 sin x − 1', '0', '+ 1', { tone: 'purple' }), lev('2 sin x', '1', ': 2', { tone: 'purple' }), lev('sin x', tort(1, 2), null, { tone: 'purple' })] },
      { say: 'Ez 30 és 150 fok.', show: [cs('l', { mutat: ['g'] }), sor('purple', '2', 'sin x = 1/2:   30°, 150°')] },
      { say: 'Összesen öt megoldás van.', show: telj(valasz('x ∈ { <b>0°;  30°;  150°;  180°;  360°</b> }')) },
      { say: 'A tipikus hiba: elosztják az egyenletet szinusz x-szel. Akkor elvész a szinusz x egyenlő 0 eset, vagyis három megoldás!', show: telj(jegyzet('Szinusz x-szel <b>ne ossz</b>: elveszne a 0°, a 180° és a 360°!')) },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Vizsgatipp és házi kihívás', steps: [
      { say: 'Ügyes voltál! Három dolgot jegyezz meg: fok vagy radián, van-e másik megoldás, és benne van-e az intervallumban.', show: sor('green', '✓', 'fok vagy radián?  ·  van másik megoldás?  ·  jó az intervallum?') },
      { say: 'És itt a házi kihívás! Egy nyári napon a hőmérséklet Celsius-fokban 18 plusz 6-szor szinusz 15 fokszor t mínusz 9, ahol t az éjfél óta eltelt órák száma. Mikor volt a leghidegebb, mikor a legmelegebb, és mikor volt 21 fok?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy nyári nap hőmérséklete (°C):   T(t) = 18 + 6 · sin (15° · (t − 9)),   t: az éjfél óta eltelt órák száma, 0 ≤ t ≤ 24.\nMikor volt a leghidegebb és a legmelegebb, és hány fok?   Mikor volt éppen 21 °C?' } },
      { say: 'Segítség: először a teljes szöget keresd meg, vagyis a 15 fokszor t mínusz 9-et, és csak utána a t-t.', show: jegyzet('Tipp: mikor lesz a 15° · (t − 9) szög −90°, 90°, 30° és 150°?') },
      { say: 'Ha megcsináltad, írd meg a megoldásodat kommentben! Ügyes voltál, szia!', show: eredmeny('A hullámok már neked dolgoznak! 💪') },
    ] },
  ],
};
