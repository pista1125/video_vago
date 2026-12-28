// Érettségi · 8. Függvények · 8.4 Függvények jellemzése · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/08-fuggvenyek/04-fuggvenyjellemzes (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
// Grafikonok: ../../grafikon.js (G.koord) és ../abrak84.js (csomópontos görbe, vetület a tengelyen).
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../grafikon');
const J = require('../abrak84');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const XI = (i) => `x<sub>${i}</sub>`;
const D = 'D<sub>f</sub>', R = 'R<sub>f</sub>';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 620 });

// ---- 4. dia: értelmezési tartomány és értékkészlet leolvasása (D = [−4; 3[, R = [−1; 3]) ----
const O4 = { from: -5, to: 4, lo: -2, hi: 4, sz: 620 };
const f4 = J.csomo([[-4, -1], [-1, 3], [1, 0], [3, 2]]);
const G4 = J.bovit(G.koord({ ...O4,
  gorbek: [{ k: 'f', f: f4, szin: 'lila', nev: 'f', nevX: 2.2 }],
  pontok: [{ k: 'pa', x: -4, y: -1, szin: 'lila' }, { k: 'pb', x: 3, y: 2, szin: 'lila', ures: true }],
  vonalak: [{ k: 'va', x1: -4, y1: -1, x2: -4, y2: 0, szin: 'kek' }, { k: 'vb', x1: 3, y1: 2, x2: 3, y2: 0, szin: 'kek' },
    { k: 'ha', x1: -4, y1: -1, x2: 0, y2: -1, szin: 'zold' }, { k: 'hb', x1: -1, y1: 3, x2: 0, y2: 3, szin: 'zold' }] }),
J.reteg(O4, [{ k: 'dx', ten: 'x', a: -4, b: 3, za: true, zb: false, szin: 'kek' }, { k: 'ry', ten: 'y', a: -1, b: 3, za: true, zb: true, szin: 'zold' }]));

// ---- 5–6. dia: zérushely, y-tengelymetszet, előjel: f(x) = (x + 2)(x − 1)(x − 3) / 3 ----
const O5 = { from: -4, to: 5, lo: -4, hi: 5, sz: 620 };
const f5 = (x) => ((x + 2) * (x - 1) * (x - 3)) / 3;
const G5 = (k) => G.koord({ ...O5,
  gorbek: [{ k: 'f', f: f5, from: -2.5, to: 3.8, szin: 'lila', nev: 'f', nevX: 3.3, latszik: k === 'elojel' }],
  pontok: [{ k: 'z1', x: -2, y: 0, szin: 'zold' }, { k: 'z2', x: 1, y: 0, szin: 'zold' },
    { k: 'z3', x: 3, y: 0, szin: 'zold' }, { k: 'y0', x: 0, y: 2, szin: 'kek', cimke: '(0; 2)' }],
  sav: [{ k: 's1', x1: -2, x2: 1, szin: '#9fe0bd' }, { k: 's2', x1: 3, x2: 3.8, szin: '#9fe0bd' },
    { k: 'n1', x1: -2.5, x2: -2, szin: '#f6b8b8' }, { k: 'n2', x1: 1, x2: 3, szin: '#f6b8b8' }] });

// ---- 7. és 9. dia: monotonitás és szélsőérték a [−5; 5] intervallumon ----
const O7 = { from: -6, to: 6, lo: -3, hi: 4, sz: 620 };
const K7 = [[-5, -1], [-2, 3], [1, -2], [4, 2], [5, 1]];
const f7 = J.csomo(K7);
const G7 = (mono) => J.bovit(G.koord({ ...O7,
  gorbek: mono
    ? [{ k: 'g1', f: f7, from: -5, to: -2, szin: 'zold' }, { k: 'g2', f: f7, from: -2, to: 1, szin: 'piros' },
      { k: 'g3', f: f7, from: 1, to: 4, szin: 'zold' }, { k: 'g4', f: f7, from: 4, to: 5, szin: 'piros', nev: 'f', nevX: 4.6 }]
    : [{ k: 'f', f: f7, from: -5, to: 5, szin: 'lila', nev: 'f', nevX: 4.6, latszik: true }],
  pontok: K7.map(([x, y], i) => ({ k: 'p' + i, x, y, szin: mono ? 'lila' : 'kek', latszik: true })),
  vonalak: mono ? [] : [{ k: 'vmx', x1: -2, y1: 3, x2: -2, y2: 0, szin: 'kek' }, { k: 'hmx', x1: -2, y1: 3, x2: 0, y2: 3, szin: 'piros' },
    { k: 'vmn', x1: 1, y1: -2, x2: 1, y2: 0, szin: 'kek' }, { k: 'hmn', x1: 1, y1: -2, x2: 0, y2: -2, szin: 'piros' }] }),
mono ? J.reteg(O7, [{ k: 'i1', ten: 'x', a: -5, b: -2, za: true, zb: true, szin: 'zold' }, { k: 'i2', ten: 'x', a: -2, b: 1, za: true, zb: true, szin: 'piros' },
  { k: 'i3', ten: 'x', a: 1, b: 4, za: true, zb: true, szin: 'zold' }, { k: 'i4', ten: 'x', a: 4, b: 5, za: true, zb: true, szin: 'piros' },
  { k: 'yrossz', ten: 'y', a: -1, b: 3, szin: 'piros' }]) : '');

// ---- 8. dia: az 1/x két ága ----
const O8 = { from: -5, to: 5, lo: -4, hi: 4, sz: 560 };
const G8 = G.koord({ ...O8,
  gorbek: [{ k: 'b', f: (x) => 1 / x, from: -5, to: -0.01, szin: 'piros', latszik: true }, { k: 'j', f: (x) => 1 / x, from: 0.01, to: 5, szin: 'piros', nev: '1/x', nevX: 2.6, latszik: true }],
  pontok: [{ k: 'm1', x: -1, y: -1, szin: 'kek', cimke: '(−1; −1)', fent: false, bal: true }, { k: 'p1', x: 1, y: 1, szin: 'kek', cimke: '(1; 1)' }] });

// ---- 10. dia: a fejtörő – hullámvasút magasság–idő grafikonja ----
const OH = { from: 0, to: 64, lo: 0, hi: 46, lepesX: 10, lepesY: 10, racs: false, xnev: 't', ynev: 'h', sz: 620 };
const KH = [[0, 5], [15, 40], [30, 10], [40, 25], [60, 0]];
const fH = J.csomo(KH);
const HULLAM = J.bovit(G.koord({ ...OH,
  gorbek: [{ k: 'f', f: fH, from: 0, to: 60, szin: 'kek', w: 7, latszik: true }],
  pontok: [{ k: 'mx', x: 15, y: 40, szin: 'piros', cimke: '(15; 40)' }],
  vonalak: [{ k: 'vm', x1: 15, y1: 40, x2: 15, y2: 0, szin: 'piros' }, { k: 'hm', x1: 15, y1: 40, x2: 0, y2: 40, szin: 'piros' }] }),
J.reteg(OH, [{ k: 'e1', ten: 'x', a: 0, b: 15, za: true, zb: true, szin: 'zold' }, { k: 'e2', ten: 'x', a: 30, b: 40, za: true, zb: true, szin: 'zold' }]));

// ---- 13–14. dia: teljes jellemzés: g(x) = |x + 1| − 2, x ∈ [−4; 2] ----
const O13 = { from: -5, to: 3, lo: -3, hi: 3, sz: 600 };
const g13 = (x) => Math.abs(x + 1) - 2;
const G13 = (k) => J.bovit(G.koord({ ...O13,
  gorbek: [{ k: 'f', f: g13, from: -4, to: 2, szin: 'lila', nev: 'g', nevX: -3.7, latszik: k === 2 }],
  pontok: [{ k: 'pa', x: -4, y: 1, szin: 'lila', latszik: k === 2 }, { k: 'pb', x: 2, y: 1, szin: 'lila', latszik: k === 2 },
    { k: 'cs', x: -1, y: -2, szin: 'piros', cimke: '(−1; −2)', fent: false, latszik: k === 2 },
    { k: 'z1', x: -3, y: 0, szin: 'zold' }, { k: 'z2', x: 1, y: 0, szin: 'zold' }],
  sav: [{ k: 'sp1', x1: -4, x2: -3, szin: '#9fe0bd' }, { k: 'sp2', x1: 1, x2: 2, szin: '#9fe0bd' }, { k: 'sn', x1: -3, x2: 1, szin: '#f6b8b8' }] }),
J.reteg(O13, [{ k: 'dx', ten: 'x', a: -4, b: 2, za: true, zb: true, szin: 'kek' }, { k: 'ry', ten: 'y', a: -2, b: 1, za: true, zb: true, szin: 'zold' },
  { k: 'm1', ten: 'x', a: -4, b: -1, za: true, zb: true, szin: 'piros' }, { k: 'm2', ten: 'x', a: -1, b: 2, za: true, zb: true, szin: 'zold' }]));

module.exports = {
  id: 'erettsegi_8_4_fuggvenyjellemzes',
  course: 'Érettségi · 8. Függvények',
  lesson: 'Függvények jellemzése',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a függvények jellemzéséről lesz szó: hogyan olvasod le egy grafikonról mindazt, amiért az érettségin pont jár.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy hullámvasút kocsijának magasságát az idő függvényében rajzoltuk le. Mikor van a kocsi a legmagasabban, és mikor emelkedik? Nem is olyan egyszerű pontosan megfogalmazni!',
      show: [{ t: 'emoji', e: '🎢', at: 0.15 }, { t: 'iras', text: 'legmagasabban: mikor?', at: 0.4 }, { t: 'iras', text: 'emelkedik: mikor?', at: 0.7 }] },
    { say: 'A grafikont és a választ a videó közepén megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: értelmezési tartomány és értékkészlet a grafikonról, zérushely és előjel, monotonitás, szélsőérték, és végül a teljes jellemzés lépésről lépésre.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Értelmezési tartomány, értékkészlet', szo: 'értékkészlet' },
        { html: 'Zérushely és előjel', szo: 'zérushely' },
        { html: 'Monotonitás és szélsőérték', szo: 'monotonitás' },
        { html: 'Teljes jellemzés', szo: 'teljes' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 8. Függvények · 8.4', title: 'Függvények jellemzése', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A függvények jellemzése a függvényes témakör leggyakoribb feladata: az elmúlt évek tizenhárom középszintű feladatsorából tizenkettőben szerepelt.', show: kiemelt('blue', 'A leggyakoribb függvényes feladat', '13 középszintű feladatsorból <b>12-ben</b> szerepelt.') },
      { say: 'Az első részben 2-4 pontos gyors kérdés: add meg a zérushelyet, a minimum helyét és értékét, vagy az értékkészletet.', show: sor('green', '1', 'I. rész: zérushely, minimum helye és értéke, értékkészlet – 2–4 pont') },
      { say: 'A második részben egy nagyobb feladat része: egy másodfokú függvény zérushelyei, szélsőértéke, vagy egy táblázat igaz-hamis állításokkal.', show: sor('purple', '2', 'II. rész: másodfokú függvény, igaz–hamis táblázat – 4–9 pont') },
      { say: 'A két leggyakoribb pontvesztés: a szélsőérték helyét és értékét összecseréled, vagy a monotonitást az y tengelyről olvasod le. Ma mindkettőt kiirtjuk!', show: jegyzet('A két leggyakoribb pontvesztés: <b>hely ↔ érték</b> csere, és monotonitás <b>y-intervallummal</b>.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mit jelent jellemezni?', steps: [
      { say: 'Egy függvény jellemzése azt jelenti, hogy rendszerezve összefoglalod a legfontosabb tulajdonságait. Középszinten hat ilyen van, mindig ugyanabban a sorrendben.',
        show: kiemelt('blue', 'Jellemzés', 'A függvény tulajdonságainak <b>rendszerezett</b> összefoglalása – mindig ugyanabban a sorrendben.') },
      { say: 'Első: az értelmezési tartomány, vagyis hol értelmezett. Második: az értékkészlet, vagyis milyen értékeket vesz fel.', show: sor('blue', '1–2', `értelmezési tartomány (${D}),   értékkészlet (${R})`) },
      { say: 'Harmadik: a zérushely, hol metszi az x tengelyt. Negyedik: az előjel, hol pozitív és hol negatív.', show: sor('green', '3–4', 'zérushely,   előjel') },
      { say: 'Ötödik: a monotonitás, hol nő és hol csökken. Hatodik: a szélsőérték, hol van a legnagyobb és a legkisebb érték.', show: sor('purple', '5–6', 'monotonitás,   szélsőérték') },
      { say: 'Ha ebben a sorrendben haladsz, egyetlen pontot érő tulajdonság sem marad ki. Emelt szinten jön még négy: a paritás, a periodicitás, a korlátosság és a konvexitás.', show: jegyzet('Emelt szinten +4: paritás, periodicitás, korlátosság, konvexitás.') },
    ] },
    // 4
    { kicker: '1–2. lépés', title: 'Értelmezési tartomány és értékkészlet', steps: [
      { say: 'Itt egy függvény grafikonja. Hol értelmezett? Ehhez a grafikont az x tengelyre vetítjük, mintha felülről rávilágítanánk.',
        show: [GR('g4', G4, 'egy függvény grafikonja a −4-től a 3-ig'), cs('g4', { mutat: ['f', 'pa', 'pb'] })] },
      { say: 'A grafikon a mínusz 4-nél kezdődik, ott teli karika van: a mínusz 4 benne van. A 3-nál üres karika: a 3 már nincs benne.',
        show: [cs('g4', { mutat: ['va', 'vb', 'dx'] }), sor('blue', 'D', `${D} = [−4; 3[`)] },
      { say: 'Az értékkészlethez az y tengelyre vetítünk. A legalacsonyabb pont a mínusz 1-nél, a legmagasabb a 3-nál van.',
        show: [cs('g4', { mutat: ['ha', 'hb', 'ry'] }), sor('green', 'R', `${R} = [−1; 3]`)] },
      { say: 'Figyeld meg: a 3-nál lévő üres karika itt nem számít, mert a 2-t a függvény máshol is felveszi.', show: sor('purple', '!', 'az üres karika (3; 2) értéke máshol is előfordul') },
      { say: 'A szabály: teli karika, zárt intervallum; üres karika, nyílt intervallum. Az intervallumot mindig a kisebb számmal kezdd!',
        show: kiemelt('blue', 'Teli vagy üres?', '● teli karika ⟶ <b>[ ]</b> zárt végpont,      ○ üres karika ⟶ <b>] [</b> nyílt végpont') },
    ] },
    // 5
    { kicker: '3. lépés', title: 'Zérushely és y-tengelymetszet', steps: [
      { say: 'A zérushely az a szám, ahol a függvény értéke nulla. A grafikonon ott, ahol a görbe metszi az x tengelyt.',
        show: [GR('g5', G5('zerus'), 'harmadfokú függvény grafikonja'), kiemelt('green', 'Zérushely', `az az x <b>szám</b>, amelyre f(x) = 0`)] },
      { say: 'Ennek a függvénynek három zérushelye van: a mínusz 2, az 1 és a 3.', show: [cs('g5', { mutat: ['f', 'z1', 'z2', 'z3'] }), sor('green', '1', 'zérushelyek:   x = −2,   x = 1,   x = 3')] },
      { say: 'Az y-tengelymetszet viszont egy pont: ahol a görbe az y tengelyt metszi. Ezt x egyenlő 0 behelyettesítésével kapod: itt f 0 egyenlő 2.', show: [cs('g5', { mutat: ['y0'] }), sor('blue', '2', 'y-tengelymetszet:   f(0) = 2   ⟶   a (0; 2) pont')] },
      { say: 'Zérushelyből lehet nulla, egy, vagy több is. Y-tengelymetszetből legfeljebb egy, hiszen a 0-hoz csak egy értéket rendelhet a függvény.', show: sor('purple', '3', 'zérushely: 0, 1, 2, … darab      y-tengelymetszet: legfeljebb 1') },
      { say: 'És a legfontosabb: a zérushely szám, nem pont! Ha a zérushelyet kérdezik, x egyenlő 3-at írj, ne azt, hogy 3; 0.', show: jegyzet('A zérushely <b>szám</b>: x = 3.  A (3; 0) a metszéspont, nem a zérushely!') },
    ] },
    // 6
    { kicker: '4. lépés', title: 'Előjel: hol pozitív, hol negatív?', steps: [
      { say: 'Az előjel azt mondja meg, hol pozitív és hol negatív a függvény. Ahol a grafikon az x tengely fölött van, ott pozitív.',
        show: [GR('g6', G5('elojel'), 'harmadfokú függvény grafikonja'), cs('g6', { mutat: ['s1', 's2'] }), sor('green', '+', 'f(x) &gt; 0, ha   −2 &lt; x &lt; 1   vagy   x &gt; 3')] },
      { say: 'Ahol az x tengely alatt, ott negatív.', show: [cs('g6', { mutat: ['n1', 'n2'] }), sor('red', '−', 'f(x) &lt; 0, ha   x &lt; −2   vagy   1 &lt; x &lt; 3')] },
      { say: 'Az előjel csak a zérushelyeken válthat. Ezért elég a zérushelyeket megtalálni, és közöttük egy-egy pontot megnézni.', show: [cs('g6', { mutat: ['z1', 'z2', 'z3'] }), kiemelt('purple', 'Előjelváltás', 'Folytonos görbe csak a <b>zérushelyeken</b> válthat előjelet.')] },
      { say: 'A zérushelyekben a függvény se nem pozitív, se nem negatív: nulla. Ezért ott nyílt az intervallum.', show: jegyzet('A zérushelyekben f(x) = 0: ezek kimaradnak a pozitív és a negatív részből is.') },
    ] },
    // 7
    { kicker: '5. lépés', title: 'Monotonitás: hol nő, hol csökken?', steps: [
      { say: 'Egy függvény szigorúan monoton növekvő egy intervallumon, ha ott nagyobb x-hez nagyobb érték tartozik. Balról jobbra haladva a görbe emelkedik.',
        show: [GR('g7', G7(true), 'függvény a −5-től az 5-ig, négy monoton szakasszal'), kiemelt('green', 'Szigorúan monoton növekvő', 'ha x<sub>1</sub> &lt; x<sub>2</sub>, akkor f(x<sub>1</sub>) &lt; f(x<sub>2</sub>)')] },
      { say: 'Ennek a függvénynek a görbéje a mínusz 5-től a mínusz 2-ig emelkedik, és az 1-től a 4-ig is. Ezeken az intervallumokon szigorúan monoton nő.', show: [cs('g7', { mutat: ['g1', 'i1', 'g3', 'i3'] }), sor('green', '↗', 'szigorúan nő:   [−5; −2]   és   [1; 4]')] },
      { say: 'A mínusz 2-től az 1-ig süllyed, és a 4-től az 5-ig is: itt szigorúan monoton csökken.',
        show: [cs('g7', { mutat: ['g2', 'i2', 'g4', 'i4'] }), sor('red', '↘', 'szigorúan csökken:   [−2; 1]   és   [4; 5]')] },
      { say: 'A fordulópontokat mindkét szomszédos zárt intervallumba beleírhatod, ez nem hiba.', show: jegyzet('A fordulópont (pl. −2) mindkét szomszédos intervallumba beírható.') },
      { say: 'És a legnagyobb csapda: a monotonitás intervallumait mindig az x tengelyről olvasd le! Aki azt írja, hogy mínusz 1-től 3-ig nő, az az y tengelyt nézte. Ez rossz.',
        show: [cs('g7', { mutat: ['yrossz'] }), sor('red', '✗', 'nő:   −1-től 3-ig   ⟵ ez y-intervallum, rossz!')] },
    ] },
    // 8
    { kicker: '5. lépés', title: 'Két ág: soha ne unió!', steps: [
      { say: 'Az 1 per x függvény két ágból áll. Mindkét ágon szigorúan monoton csökken.',
        show: [GR('g8', G8, 'az 1 per x függvény két ága', 560), sor('red', '↘', 'szigorúan csökken:   ]−∞; 0[   és   ]0; +∞[')] },
      { say: 'De a két ágat nem szabad unióval összevonni! Nézd: mínusz 1 kisebb, mint 1, és a hozzájuk tartozó érték, a mínusz 1, is kisebb, mint az 1.', show: [cs('g8', { mutat: ['m1', 'p1'] }), sor('purple', '?', '−1 &lt; 1,   és   f(−1) = −1 &lt; 1 = f(1)')] },
      { say: 'Itt nagyobb x-hez nagyobb érték tartozik, tehát a két ág együtt nem csökkenő.', show: sor('red', '✗', 'csökken a ]−∞; 0[ ∪ ]0; +∞[ halmazon   ⟵ hamis állítás!') },
      { say: 'A helyes megfogalmazás: szigorúan csökken a mínusz végtelentől 0-ig tartó intervallumon, és külön a 0-tól plusz végtelenig tartó intervallumon. Az „és” szót használd, ne az unió jelét.',
        show: eredmeny('Különálló ágak: „… intervallumon <b>és</b> … intervallumon”, nem ∪!') },
    ] },
    // 9
    { kicker: '6. lépés', title: 'Szélsőérték: hely és érték', steps: [
      { say: 'Ugyanez a függvény. Hol van a legnagyobb értéke? A legmagasabb pont a mínusz 2 fölött van, és 3 magasan.',
        show: [GR('g9', G7(false), 'függvény a −5-től az 5-ig'), cs('g9', { mutat: ['vmx', 'hmx'] }), sor('blue', 'max', 'maximum helye:   x = −2,      maximum értéke:   3')] },
      { say: 'A legkisebb értéke az 1-nél van, és ez mínusz 2.', show: [cs('g9', { mutat: ['vmn', 'hmn'] }), sor('purple', 'min', 'minimum helye:   x = 1,      minimum értéke:   −2')] },
      { say: 'A hely mindig az x tengelyen van: hol? Az érték az y tengelyen: mennyi? Ezt a kettőt soha ne cseréld össze!', show: kiemelt('amber', 'HOL? és MENNYI?', 'HOL? ⟶ a szélsőérték <b>helye</b> (x)<br>MENNYI? ⟶ a szélsőérték <b>értéke</b> (y)') },
      { say: 'A 4-nél is van egy csúcs, ez helyi, más szóval lokális maximum: a környezetében ez a legnagyobb, de az egész függvénynek nem. A mínusz 2-nél lévő pedig globális, abszolút maximum.', show: sor('green', '•', 'lokális maximum: x = 4, értéke 2<br>globális maximum: x = −2, értéke 3') },
      { say: 'Zárt intervallum végpontján is lehet szélsőérték! Ha az 5-nél a görbe mélyebbre menne, mint mínusz 2, ott lenne a minimum.', show: jegyzet('Zárt intervallumnál a <b>végpontokat</b> is nézd meg: ott is lehet szélsőérték!') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hullámvasút', steps: [
      { say: 'És itt a videó eleji kérdés! A hullámvasút kocsijának magassága méterben, az idő függvényében, másodpercben. Mikor van a legmagasabban?',
        show: [GR('gh', HULLAM, 'hullámvasút magasság–idő grafikonja'), sor('blue', '❓', 'Mikor van a legmagasabban?   Mikor emelkedik?'), sor('indigo', '📈', 't: idő (s),   h: magasság (m)')] },
      { say: 'A legmagasabb pont a 15. másodpercnél van, és 40 méter magasan. A maximum helye 15 másodperc, az értéke 40 méter.', show: [cs('gh', { mutat: ['mx', 'vm', 'hm'] }), sor('purple', '1', 'maximum helye: t = 15 s,      értéke: 40 m')] },
      { say: 'Mikor emelkedik? Ahol a függvény nő: a 0-tól a 15. másodpercig, és a 30-tól a 40. másodpercig.', show: [cs('gh', { mutat: ['e1', 'e2'] }), sor('green', '2', 'emelkedik (nő):   [0; 15]   és   [30; 40]')] },
      { say: 'Ugye, hogy pontosan megfogalmazni nem is olyan egyszerű? A válasz egy hely és egy érték, meg két időintervallum, és nem magasságok!',
        show: valasz('legmagasabban: <b>t = 15 s</b>-nál (40 m);   emelkedik: <b>[0; 15]</b> és <b>[30; 40]</b> s alatt') },
    ] },
    // 11
    { kicker: 'Képletből', title: 'Szélsőérték képletből: teljes négyzet', steps: [
      { say: 'Grafikon nélkül, képletből is megkapod a szélsőértéket. Másodfokú függvénynél alakítsd teljes négyzetté: a-szor x mínusz u a négyzeten, plusz v.',
        show: kiemelt('blue', '<span style="text-transform:none">a(x − u)<sup>2</sup> + v</span>', 'a &gt; 0: <b>minimum</b>,  a &lt; 0: <b>maximum</b>;   helye: x = u,   értéke: v') },
      { say: 'Például: x négyzet plusz 4x mínusz 1. Az x négyzet plusz 4x az x plusz 2 négyzetéből jön, csak abban van még egy plusz 4. Ezt levonjuk: x plusz 2 a négyzeten, mínusz 4, mínusz 1. Összevonva: x plusz 2 a négyzeten mínusz 5.', show: [lev('f(x)', `${N('x')} + 4x − 1`, 'teljes négyzet'), lev('', `${N('(x + 2)')} − 4 − 1`, 'összevonás'), lev('', `${N('(x + 2)')} − 5`)] },
      { say: 'A négyzet sosem negatív, és ott nulla, ahol x plusz 2 egyenlő 0, vagyis x egyenlő mínusz 2. Ezért a minimum helye mínusz 2, az értéke mínusz 5.', show: sor('green', '1', `${N('(x + 2)')} ≥ 0   ⟶   minimum helye: x = −2,   értéke: −5`) },
      { say: 'Az értékkészlet ebből már jön: mínusz 5-től plusz végtelenig, zárt a mínusz 5-nél.', show: sor('purple', '2', `${R} = [−5; +∞[`) },
      { say: 'Ugyanígy működik az abszolútérték-függvény is, a-szor x mínusz u abszolút értéke, plusz v: a csúcs az u helyen van, az értéke v. A négyzetgyök-függvénynél a kezdőpontban van a minimum.', show: sor('amber', '3', 'a|x − u| + v:  csúcs x = u-nál, értéke v;      √(x − u) + v:  minimum x = u-nál, értéke v') },
      { say: 'Figyelj az előjelre: x plusz 2 a négyzetben a csúcs a mínusz 2-nél van, nem a plusz 2-nél!', show: jegyzet(`${N('(x + 2)')}: a csúcs helye <b>−2</b>, nem +2!`) },
    ] },
    // 12
    { kicker: 'Alapfüggvények', title: 'Az alapfüggvények jellemzése', steps: [
      { say: 'Az alapfüggvények tulajdonságait érdemes fejből tudni, mert a feladatok ezekre épülnek. A lineáris függvénynek pozitív meredekségnél nincs szélsőértéke, és szigorúan nő.', show: sor('blue', 'mx + b', 'm &gt; 0: szigorúan nő ℝ-en;  zérushely: x = −b/m;  szélsőérték: nincs') },
      { say: 'Az x négyzet és az abszolútérték: értékkészletük a nemnegatív számok, a 0-ig csökkennek, onnan nőnek, és a 0-ban van a minimumuk.', show: sor('purple', `${N('x')}, |x|`, `${R} = [0; +∞[;  ↘ ]−∞; 0],  ↗ [0; +∞[;  minimum: x = 0, értéke 0`) },
      { say: 'A négyzetgyök csak a nemnegatív számokon értelmezett, szigorúan nő, és a 0-ban van a minimuma.', show: sor('green', '√x', `${D} = [0; +∞[;  szigorúan nő;  minimum: x = 0, értéke 0`) },
      { say: 'A 2 az x-ediken mindig pozitív, ezért nincs zérushelye, és a minimuma sincs, mert a 0-t sosem éri el. A 2-es alapú logaritmusnak az 1 a zérushelye.', show: sor('amber', '2<sup>x</sup>, log<sub>2</sub>x', `2<sup>x</sup>: ${R} = ]0; +∞[, nincs zérushely;   log<sub>2</sub>x: ${D} = ]0; +∞[, zérushely x = 1`) },
      { say: 'Ha az alap 0 és 1 közötti, például egy ketted az x-ediken, akkor a függvény szigorúan csökken. A többi tulajdonság marad.', show: jegyzet('0 &lt; a &lt; 1 alapnál az exponenciális és a logaritmus <b>szigorúan csökken</b>.') },
    ] },
    // 13
    { kicker: 'Teljes jellemzés', title: 'Teljes jellemzés lépésről lépésre – 1.', steps: [
      { say: 'Most jellemezzünk egy függvényt elejétől a végéig! g x egyenlő x plusz 1 abszolút értéke mínusz 2, a mínusz 4-től a 2-ig tartó zárt intervallumon. Ez egy eltolt abszolútérték-függvény, a csúcsa a mínusz 1; mínusz 2 pont.',
        show: [GR('g13', G13(1), 'g(x) = |x + 1| − 2 a [−4; 2] intervallumon', 600), cs('g13', { mutat: ['f', 'pa', 'pb', 'cs'] }), sor('blue', '📈', 'g(x) = |x + 1| − 2,   x ∈ [−4; 2];   csúcs: (−1; −2)')] },
      { say: 'Első lépés: az értelmezési tartomány. Ezt most a feladat megadja: a mínusz 4-től a 2-ig, zárt intervallum.', show: [cs('g13', { mutat: ['dx'] }), sor('blue', '1', 'D<sub>g</sub> = [−4; 2]')] },
      { say: 'Második: az értékkészlet. A végpontokban behelyettesítek. g mínusz 4: mínusz 4 plusz 1 abszolút értéke 3, mínusz 2, az 1. g 2: 3 mínusz 2, az is 1.', show: [lev('g(−4)', '3 − 2 = 1', '|−4 + 1| = 3'), lev('g(2)', '3 − 2 = 1', '|2 + 1| = 3')] },
      { say: 'A legkisebb érték a csúcsban mínusz 2. Az értékkészlet tehát mínusz 2-től 1-ig.', show: [cs('g13', { mutat: ['ry'] }), sor('green', '2', 'csúcs: −2,   végpontok: 1   ⟶   R<sub>g</sub> = [−2; 1]')] },
    ] },
    // 14
    { kicker: 'Teljes jellemzés', title: 'Teljes jellemzés – a zérushelyek', steps: [
      { say: 'Harmadik lépés: a zérushelyek. Megoldjuk a g x egyenlő 0 egyenletet: x plusz 1 abszolút értéke mínusz 2 egyenlő 0. Hozzáadok 2-t: x plusz 1 abszolút értéke 2.', show: [GR('g13', G13(1), 'g(x) = |x + 1| − 2 a [−4; 2] intervallumon', 600), cs('g13', { mutat: ['f', 'pa', 'pb', 'cs'] }), lev('|x + 1| − 2', '0', '+ 2'), lev('|x + 1|', '2', 'két eset')] },
      { say: 'Két eset van. Ha x plusz 1 egyenlő 2, kivonok 1-et: x egyenlő 1.', show: [lev('x + 1', '2', '− 1', { uj: true }), lev(XI(1), '1')] },
      { say: 'Ha x plusz 1 egyenlő mínusz 2, itt is kivonok 1-et: x egyenlő mínusz 3.', show: [lev('x + 1', '−2', '− 1', { uj: true }), lev(XI(2), '−3'), cs('g13', { mutat: ['z1', 'z2'] })] },
      { say: 'Ellenőrzés: g 1 egyenlő 2 mínusz 2, az 0. g mínusz 3 egyenlő 2 mínusz 2, az is 0. Mindkettő benne van az intervallumban.', show: [sor('green', '✓', 'Ellenőrzés: g(1) = 2 − 2 = 0 ✓,   g(−3) = |−2| − 2 = 0 ✓'), sor('purple', '3', 'zérushelyek: 1 és −3,   mindkettő ∈ [−4; 2]')] },
    ] },
    // 15
    { kicker: 'Teljes jellemzés', title: 'Teljes jellemzés lépésről lépésre – 2.', steps: [
      { say: 'Negyedik: az előjel. A zérushelyek között, a mínusz 3 és az 1 között a grafikon az x tengely alatt van: itt negatív. A két szélén pozitív.',
        show: [GR('g14', G13(2), 'g(x) = |x + 1| − 2 a [−4; 2] intervallumon', 600), cs('g14', { mutat: ['sp1', 'sp2', 'sn', 'z1', 'z2'] }), sor('green', '4', 'g(x) &gt; 0:  [−4; −3[  és  ]1; 2];      g(x) &lt; 0:  ]−3; 1[')] },
      { say: 'Ötödik: a monotonitás. A mínusz 4-től a mínusz 1-ig szigorúan csökken, a mínusz 1-től a 2-ig szigorúan nő.', show: [cs('g14', { rejt: ['sp1', 'sp2', 'sn'], mutat: ['m1', 'm2'] }), sor('purple', '5', '↘ [−4; −1],      ↗ [−1; 2]')] },
      { say: 'Hatodik: a szélsőérték. A minimum helye mínusz 1, az értéke mínusz 2. A maximum értéke 1, és ezt két helyen is felveszi: a mínusz 4-nél és a 2-nél.', show: sor('amber', '6', 'minimum: helye −1, értéke −2;      maximum: helye −4 és 2, értéke 1') },
      { say: 'Kész a teljes jellemzés! Hat lépés, mindegyik egy-egy rövid sor.', show: eredmeny('D, R, zérushely, előjel, monotonitás, szélsőérték – kész! ✅') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Jellemezd a valós számokon értelmezett f x egyenlő x plusz 1 a négyzeten mínusz 9 függvényt: add meg a zérushelyeit, a szélsőértékét, az értékkészletét és a monotonitását! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 2, null, null, `Jellemezd az f: ℝ → ℝ,  f(x) = ${N('(x + 1)')} − 9 függvényt!\nAdd meg a zérushelyeit, a szélsőértékét (helyét és értékét), az értékkészletét és a monotonitását!`)), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Zérushelyek: x plusz 1 a négyzeten mínusz 9 egyenlő 0. Hozzáadok 9-et: x plusz 1 a négyzeten egyenlő 9.', show: [lev(`${N('(x + 1)')} − 9`, '0', '+ 9'), lev(N('(x + 1)'), '9', '√   (két előjel: ±)')] },
      { say: 'Gyököt vonok, két előjellel: x plusz 1 egyenlő plusz-mínusz 3. Kivonok 1-et: az egyik zérushely a 2, a másik a mínusz 4.', show: [lev('x + 1', '±3', '− 1'), lev('x', '−1 ± 3', `${XI(1)} = 2,   ${XI(2)} = −4`)] },
      { say: 'Ellenőrzés: 2 plusz 1 a négyzeten 9, mínusz 9, az 0. Mínusz 4 plusz 1 az mínusz 3, a négyzete 9, mínusz 9, az is 0.', show: sor('green', '✓', `Ellenőrzés: f(2) = ${N('3')} − 9 = 0 ✓,   f(−4) = ${N('(−3)')} − 9 = 0 ✓`) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a többi tulajdonság', steps: [
      { say: 'Szélsőérték: a teljes négyzetes alakból minimum, a helye mínusz 1, az értéke mínusz 9. Az értékkészlet mínusz 9-től plusz végtelenig.', show: sor('purple', '•', `minimum: helye x = −1, értéke −9;      ${R} = [−9; +∞[`) },
      { say: 'Monotonitás: mínusz végtelentől mínusz 1-ig szigorúan csökken, mínusz 1-től plusz végtelenig szigorúan nő.', show: sor('amber', '•', '↘ ]−∞; −1],      ↗ [−1; +∞[') },
      { say: 'Ha a minimum helyére 1-et írtál, az előjel csúszott el: a csúcs ott van, ahol a zárójel nulla.', show: jegyzet(`${N('(x + 1)')}: a minimum helye <b>−1</b>, ott nulla a zárójel.`) },
    ] },
    // 18
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a szélsőérték helyét és értékét összecseréled.', show: sor('red', '1', 'hely ↔ érték csere: a hely x, az érték y!') },
      { say: 'A második: a monotonitást y-intervallummal adod meg. Mindig x-intervallum kell!', show: sor('red', '2', 'monotonitás: <b>x-intervallum</b>, nem „−1-től 3-ig nő” az y tengelyen') },
      { say: 'A harmadik: a különálló ágakat unióval kötöd össze, mint az 1 per x-nél.', show: sor('red', '3', '1/x: „]−∞; 0[ és ]0; +∞[”, nem unió') },
      { say: 'A negyedik: a zérushelyet pontként adod meg. A zérushely szám!', show: sor('red', '4', 'zérushely: x = 3, nem (3; 0)') },
      { say: 'Az ötödik: zárt intervallumon elfelejted a végpontokat. Ott is lehet a legnagyobb vagy a legkisebb érték.', show: sor('red', '5', 'zárt intervallum: a végpontokban is számold ki az értéket!') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az értelmezési tartományt az x tengelyre, az értékkészletet az y tengelyre vetítve olvasod le. Teli karika zárt, üres karika nyílt végpont.', show: sor('blue', '1', `${D}: vetítés az x tengelyre,   ${R}: vetítés az y tengelyre;   ● zárt, ○ nyílt`) },
      { say: 'A zérushely szám, az y-tengelymetszet pont. Az előjel csak a zérushelyeken válthat.', show: sor('green', '2', 'zérushely: szám;   y-tengelymetszet: (0; f(0)) pont') },
      { say: 'A monotonitás x-intervallum, és a különálló ágakat ne vond össze.', show: sor('purple', '3', 'monotonitás: x-intervallumok, „és”-sel, unió nélkül') },
      { say: 'A szélsőértéknél: hol van, és mennyi. Képletből teljes négyzettel kapod meg.', show: sor('amber', '4', 'szélsőérték: HOL? (x) és MENNYI? (y);   a(x − u)<sup>2</sup> + v') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Hat lépés, mindig ugyanabban a sorrendben! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
