// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/01-elsofoku-egyenletek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 230, koz: 80, big, ...o });

// ---- Mérleg: a 2x + 3 = 11 egyenlet. Bal serpenyő: két x-doboz (x1, x2) és három 1-es súly (b1–b3);
//      jobb serpenyő: tizenegy 1-es súly (j1–j11; alsó sor j1–j6, felső sor j7–j11). A lépések: rejt / szin.
const VON = A.VON;
const suly = (k, cx, cy) => A.resz(k, `<circle data-sz="" cx="${cx}" cy="${cy}" r="22" fill="${A.C.kek}" stroke="${VON}" stroke-width="3"/>` + A.tx(cx, cy + 1, '1', 30));
const doboz = (k, x) => A.resz(k, `<rect data-sz="" x="${x}" y="244" width="74" height="74" rx="10" fill="${A.C.sarga}" stroke="${VON}" stroke-width="4"/>` + A.tx(x + 37, 280, 'x', 50));
const MERLEG = A.svg(900, 430,
  `<path d="M450 176 L392 412 H508 Z" fill="${A.C.szurke}" stroke="${VON}" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M220 172 L50 318 M220 172 L390 318 M680 172 L510 318 M680 172 L850 318" stroke="${VON}" stroke-width="3" fill="none"/>`
  + `<path d="M196 172 H704" stroke="${VON}" stroke-width="14" stroke-linecap="round"/><circle cx="450" cy="172" r="12" fill="${VON}"/>`
  + `<path d="M50 318 Q220 392 390 318 Z" fill="#e8eefc" stroke="${VON}" stroke-width="5"/>`
  + `<path d="M510 318 Q680 392 850 318 Z" fill="#e8eefc" stroke="${VON}" stroke-width="5"/>`
  + doboz('x1', 66) + doboz('x2', 150)
  + suly('b1', 268, 296) + suly('b2', 316, 296) + suly('b3', 364, 296)
  + [0, 1, 2, 3, 4, 5].map((i) => suly('j' + (i + 1), 545 + i * 52, 296)).join('')
  + [0, 1, 2, 3, 4].map((i) => suly('j' + (i + 7), 571 + i * 52, 252)).join('')
  + A.tx(220, 120, 'bal oldal', 40, { c: A.TON.blue }) + A.tx(680, 120, 'jobb oldal', 40, { c: A.TON.blue }), 760);

// táblázatok oszlopai
const O4 = '1.5fr 1fr 1fr 1.3fr';
const O3 = '1.4fr 1fr 1.4fr';

module.exports = {
  id: 'erettsegi_6_1_elsofoku_egyenletek',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az elsőfokú egyenletek és egyenlőtlenségek jönnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'A fejtörő egy ősi sírfelirat: Diophantosz élete hatodát gyerekként, tizenkettedét ifjúként, hetedét nőtlenül töltötte. Öt évvel az esküvője után fia született, aki apja fele életét élte meg, és utána még négy évet élt. Hány évet élt?',
      show: [{ t: 'iras', text: '1/6 + 1/12 + 1/7 + 5 év + 1/2 + 4 év', at: 0.25 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Egy egyenlettel egy perc alatt kijön, a videóban megmutatom!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mérlegelv, zárójelek és törtek, egyenlőtlenségek, és a szöveges feladatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A mérlegelv', szo: 'mérlegelv' },
        { html: 'Zárójelek és törtek', szo: 'zárójelek' },
        { html: 'Egyenlőtlenségek', szo: 'egyenlőtlenségek' },
        { html: 'Szöveges feladatok', szo: 'szöveges' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.1', title: 'Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elsőfokú egyenlet szinte minden érettségin ott van, sokszor kétszer is.', show: kiemelt('blue', 'Minden érettségin', 'Az elsőfokú egyenlet az egyenletmegoldás alapja.') },
      { say: 'A második rész első feladata gyakran így kezdődik: oldja meg a valós számok halmazán! Utána egy törtes vagy zárójeles egyenlet jön, 4-5 pontért.', show: sor('blue', '1', 'II. rész, 13. a): törtes vagy zárójeles egyenlet – 4–5 pont') },
      { say: 'A szöveges feladatokban is ez a kulcs: taxi viteldíja, átlag, közös munka, bérlet vagy jegy.', show: sor('purple', '2', 'szöveges feladat: díj, átlag, közös munka, mozgás, keverés') },
      { say: 'És van egy pont, amit sokan elhagynak: az ellenőrzés. A megoldás végén a kapott számot visszaírod az eredeti egyenletbe.', show: sor('green', '3', 'ellenőrzés: behelyettesítés az <b>eredeti</b> egyenletbe – ez is pont!') },
      { say: 'Ebben a videóban minden megoldás végén lesz egy ilyen zöld sor. Szokj hozzá, mert az érettségin ezért is pontot kapsz!', show: ELL('x = 4 → bal oldal: 11, jobb oldal: 11') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Egyenlet, gyök, megoldáshalmaz', steps: [
      { say: 'Az elsőfokú egyenlet olyan egyenlet, amely átalakításokkal a-szor x plusz b egyenlő nulla alakra hozható, ahol a nem nulla.', show: kiemelt('blue', 'Elsőfokú egyenlet', 'ax + b = 0   alakra hozható, ahol   a ≠ 0') },
      { say: 'Az egyenlet gyöke, más szóval megoldása az a szám, amelyet x helyére írva a két oldal egyenlő lesz.', show: sor('blue', '1', '<b>gyök</b> (megoldás): x helyére írva igaz állítást kapunk') },
      { say: 'Az egyenletet mindig egy alaphalmazon oldjuk meg. Az érettségin ez szinte mindig a valós számok halmaza. Ezt jelenti az „oldja meg a valós számok halmazán”.', show: sor('purple', '2', '<b>alaphalmaz</b>: ahol keressük a megoldást – általában ℝ') },
      { say: 'A megoldáshalmaz azokból az elemekből áll, amelyek kielégítik az egyenletet.', show: sor('green', '3', '<b>megoldáshalmaz</b>: M = {a gyökök}') },
      { say: 'Az alaphalmaz számít! A 2x egyenlő 5-nek a valós számok között van megoldása, a 2,5. Az egész számok között viszont nincs, a megoldáshalmaz üres.', show: sor('amber', '!', '2x = 5:      ℝ-en  M = {2,5}      ℤ-n  M = ∅') },
      { say: 'Szöveges feladatban is így van: ha tanulók számára 12,5 jön ki, az nem lehet válasz.', show: jegyzet('Szöveges feladatban: darabszám, létszám csak egész lehet!') },
    ] },
    // 4
    { kicker: 'A mérlegelv', title: 'Az egyenlet egy mérleg', steps: [
      { say: 'Az egyenletet képzeld el egy egyensúlyban lévő mérlegként! A bal serpenyőben a bal oldal: két doboz, mindegyikben x darab golyó, és még három golyó. A jobb serpenyőben 11 golyó.',
        show: [{ ...A.abra('m', MERLEG, 'kétkarú mérleg, bal oldalon két x-es doboz és három 1-es súly, jobb oldalon tizenegy 1-es súly'), bal: true, w: 780 }, sor('blue', '=', '2x + 3 = 11')] },
      { say: 'A mérleg akkor marad egyensúlyban, ha mindkét oldallal ugyanazt csinálod. Vegyünk le mindkét oldalról 3 golyót!',
        show: [cs('m', { szin: [['b1', 'piros'], ['b2', 'piros'], ['b3', 'piros'], ['j9', 'piros'], ['j10', 'piros'], ['j11', 'piros']] }), sor('red', '1', '2x + 3 = 11      | − 3')] },
      { say: 'Maradt két doboz a 8 golyóval szemben.',
        show: [cs('m', { rejt: ['b1', 'b2', 'b3', 'j9', 'j10', 'j11'] }), sor('blue', '→', '2x = 8')] },
      { say: 'Most felezzük meg mindkét oldalt: egy doboz, és vele szemben 4 golyó.',
        show: [cs('m', { szin: [['x2', 'piros'], ['j5', 'piros'], ['j6', 'piros'], ['j7', 'piros'], ['j8', 'piros']] }), sor('purple', '2', '2x = 8      | : 2')] },
      { say: 'Egy doboz egyensúlyt tart 4 golyóval: x egyenlő 4.',
        show: [cs('m', { rejt: ['x2', 'j5', 'j6', 'j7', 'j8'] }), eredmeny('x = 4')] },
      { say: 'Ellenőrzés: 2-szer 4 plusz 3, az 11. Pontosan a jobb oldal!', show: ELL('x = 4 → bal oldal: 2 · 4 + 3 = 11, jobb oldal: 11') },
    ] },
    // 5
    { kicker: 'A mérlegelv', title: 'Ekvivalens átalakítások', steps: [
      { say: 'Ezek a mérleg szabályai. Mindkét oldalhoz hozzáadhatod vagy kivonhatod ugyanazt. A gyakorlatban ez az átvitel a másik oldalra, ellentétes előjellel.', show: sor('blue', '1', 'mindkét oldalhoz ugyanazt adom / vonom ki   (átvitel ellentétes előjellel)') },
      { say: 'Mindkét oldalt szorozhatod vagy oszthatod ugyanazzal a számmal, de csak akkor, ha az nem nulla!', show: sor('purple', '2', 'mindkét oldalt ugyanazzal szorzom / osztom, ha az <b>nem 0</b>') },
      { say: 'Ezek az ekvivalens átalakítások: nem változtatják meg a megoldáshalmazt.', show: kiemelt('blue', 'Ekvivalens átalakítás', 'A megoldáshalmaz nem változik.') },
      { say: 'A biztos sorrend: először eltünteted a törteket, aztán felbontod a zárójeleket, utána az x-es tagokat az egyik oldalra, a számokat a másikra viszed, végül osztasz.', show: sor('green', '→', 'törtek ⟶ zárójelek ⟶ rendezés ⟶ osztás') },
      { say: 'Egy tipp: az x-eket arra az oldalra gyűjtsd, ahol több van belőlük! 2x plusz 7 egyenlő 5x mínusz 8: itt jobbra érdemes, és így 15 egyenlő 3x, x egyenlő 5.', show: sor('purple', '💡', '2x + 7 = 5x − 8   ⟶   15 = 3x   ⟶   x = 5') },
      { say: 'Ellenőrzés: a bal oldal 17, a jobb oldal 25 mínusz 8, az is 17.', show: ELL('x = 5 → bal oldal: 17, jobb oldal: 17') },
    ] },
    // 6
    { kicker: 'Zárójelek', title: 'Zárójel és mínuszjel', steps: [
      { say: 'Ha szám áll a zárójel előtt, a zárójelben minden tagot megszorzol vele. Ha mínusz, minden tag előjele megfordul.', show: kiemelt('purple', 'Zárójel előtt', '−3(2x − 5) = −6x + 15            −(4x − 7) = −4x + 7') },
      { say: 'Oldjuk meg: 4-szer x mínusz 3, mínusz 2-szer 3 mínusz x, egyenlő 3x plusz 3.', show: sor('blue', '?', '4(x − 3) − 2(3 − x) = 3x + 3') },
      { say: 'Felbontom a zárójeleket. Figyelj a második zárójelre: mínusz 2-szer 3 az mínusz 6, mínusz 2-szer mínusz x az plusz 2x!', show: sor('blue', '1', '4x − 12 − 6 + 2x = 3x + 3') },
      { say: 'Összevonok: 6x mínusz 18 egyenlő 3x plusz 3. Kivonok 3x-et, hozzáadok 18-at: 3x egyenlő 21.', show: sor('purple', '2', '6x − 18 = 3x + 3      ⟶      3x = 21') },
      { say: 'Tehát x egyenlő 7.', show: eredmeny('x = 7') },
      { say: 'Ellenőrzés: a bal oldal 4-szer 4, az 16, mínusz 2-szer mínusz 4, az plusz 8, összesen 24. A jobb oldal 21 plusz 3, az is 24.', show: ELL('x = 7 → bal oldal: 16 + 8 = 24, jobb oldal: 24') },
    ] },
    // 7
    { kicker: 'Törtek', title: 'Törtek eltüntetése', steps: [
      { say: 'Ha törtek vannak az egyenletben, szorozd meg az egész egyenletet a nevezők legkisebb közös többszörösével. Minden tagot!', show: kiemelt('blue', 'Törtek eltüntetése', 'Szorozz a közös nevezővel – <b>minden tagot</b>, a jobb oldalt is!') },
      { say: 'Példa: 2x mínusz 1 per 3, mínusz x plusz 2 per 2, egyenlő 1. A közös nevező 6.', show: sor('blue', '?', `${T('2x − 1', '3')} − ${T('x + 2', '2')} = 1      | · 6`) },
      { say: 'Az első törtből 2-szer 2x mínusz 1 lesz, a másodikból 3-szor x plusz 2. És a jobb oldali 1-ből 6! Figyeld: a törtvonal zárójelként fogja össze a számlálót.', show: sor('blue', '1', '2(2x − 1) − 3(x + 2) = 6') },
      { say: 'Felbontom a zárójeleket. A mínusz a második zárójel minden tagjára vonatkozik: mínusz 3x mínusz 6.', show: sor('purple', '2', '4x − 2 − 3x − 6 = 6      ⟶      x − 8 = 6') },
      { say: 'Tehát x egyenlő 14.', show: eredmeny('x = 14') },
      { say: 'Ellenőrzés: 27 per 3 az 9, 16 per 2 az 8. 9 mínusz 8 az 1.', show: ELL(`x = 14 → bal oldal: ${T('27', '3')} − ${T('16', '2')} = 9 − 8 = 1, jobb oldal: 1`) },
      { say: 'Tizedes törtnél ugyanez a trükk: szorozz 10-zel vagy 100-zal, és egész számokkal dolgozhatsz.', show: jegyzet('Tizedes tört: 0,25x + 1,5 = 0,4x − 0,3   | · 100   ⟶   25x + 150 = 40x − 30') },
    ] },
    // 8
    { kicker: 'Különleges esetek', title: 'Ha az x kiesik', steps: [
      { say: 'Előfordul, hogy az összevonás után eltűnik az x. Ez nem hiba! Két eset lehet.', show: kiemelt('purple', '0 · x = c', 'Az x kiesett: azonosság vagy ellentmondás.') },
      { say: 'Az első: 2-szer 3x mínusz 4, mínusz 6x egyenlő mínusz 8. Felbontva: 6x mínusz 8 mínusz 6x, az mínusz 8. Mínusz 8 egyenlő mínusz 8: ez mindig igaz.', show: sor('blue', '1', '2(3x − 4) − 6x = −8      ⟶      −8 = −8') },
      { say: 'Ez azonosság: bármilyen számot írsz x helyére, igaz lesz. A megoldáshalmaz az összes valós szám.', show: sor('green', '✓', 'azonosság:   0 · x = 0      ⟶      M = ℝ') },
      { say: 'A második: 4-szer x plusz 1, mínusz 2-szer 2x mínusz 3, egyenlő 5. Felbontva: 4x plusz 4 mínusz 4x plusz 6, az 10. Tehát 10 egyenlő 5.', show: sor('blue', '2', '4(x + 1) − 2(2x − 3) = 5      ⟶      10 = 5') },
      { say: 'Ez ellentmondás: semmilyen x-re nem igaz. Nincs megoldás, a megoldáshalmaz üres.', show: sor('red', '✗', 'ellentmondás:   0 · x = 5      ⟶      M = ∅') },
      { say: 'Ilyenkor ne írd, hogy x egyenlő nulla! Az x eltűnt, a kérdés csak az, hogy igaz vagy hamis a maradék.', show: jegyzet('Ha az x kiesik, a válasz nem x = 0, hanem M = ℝ vagy M = ∅!') },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg a három egyenletet: 3-szor x mínusz 2, mínusz x mínusz 4, egyenlő 10. Aztán x plusz 1 per 4, mínusz x mínusz 2 per 6, egyenlő 1. Végül 2-szer x plusz 3 egyenlő 2x plusz 5. Állítsd meg a videót, és próbáld meg!',
        show: [telj(feladat(0, 1, null, null, `Oldd meg a valós számok halmazán!\na)  3(x − 2) − (x − 4) = 10      b)  ${T('x + 1', '4')} − ${T('x − 2', '6')} = 1      c)  2(x + 3) = 2x + 5`)), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben a mínusz a második zárójel előtt: mínusz x plusz 4. Így 2x mínusz 2 egyenlő 10, x egyenlő 6.', show: sor('blue', 'a', '3x − 6 − x + 4 = 10   ⟶   2x = 12   ⟶   x = 6') },
      { say: 'A b) részben 12-vel szorzok: 3x plusz 3, mínusz 2x plusz 4, egyenlő 12. Ebből x egyenlő 5.', show: sor('purple', 'b', '3(x + 1) − 2(x − 2) = 12   ⟶   x + 7 = 12   ⟶   x = 5') },
      { say: 'A c) részben 2x plusz 6 egyenlő 2x plusz 5, vagyis 6 egyenlő 5. Ez ellentmondás, nincs megoldás.', show: sor('red', 'c', '2x + 6 = 2x + 5   ⟶   6 = 5   ⟶   M = ∅') },
      { say: 'Ellenőrzés a b) részre: 6 per 4 az 1,5, 3 per 6 az 0,5, a különbségük 1.', show: ELL(`b) x = 5 → ${T('6', '4')} − ${T('3', '6')} = 1,5 − 0,5 = 1`) },
    ] },
    // 10
    { kicker: 'Egyenlőtlenségek', title: 'Az irányváltás szabálya', steps: [
      { say: 'Az egyenlőtlenséget ugyanígy oldod meg, mint az egyenletet, egyetlen különbséggel.', show: kiemelt('amber', 'Az egyetlen különbség', 'Ha <b>negatív</b> számmal szorzol vagy osztasz, a relációjel <b>megfordul</b>!') },
      { say: 'Miért? 2 kisebb, mint 5. Szorozzuk meg mindkettőt mínusz 1-gyel: mínusz 2 és mínusz 5. De a mínusz 2 a nagyobb! A negatív szorzás tükrözi a számegyenest.', show: sor('purple', '!', '2 < 5      | · (−1)      ⟶      −2 > −5') },
      { say: 'Példa: 3-szor 2 mínusz x nagyobb vagy egyenlő, mint x plusz 14. Felbontom: 6 mínusz 3x nagyobb vagy egyenlő, mint x plusz 14.', show: sor('blue', '1', '3(2 − x) ≥ x + 14      ⟶      6 − 3x ≥ x + 14') },
      { say: 'Az x-eket jobbra viszem, ahol pozitív lesz az együtthatójuk: mínusz 8 nagyobb vagy egyenlő, mint 4x. Így 4-gyel osztok, ami pozitív, nem kell irányt váltani.', show: sor('blue', '2', '−8 ≥ 4x      | : 4      ⟶      −2 ≥ x') },
      { say: 'Ez azt jelenti: x kisebb vagy egyenlő, mint mínusz 2.', show: eredmeny('x ≤ −2') },
      { say: 'Próbaszámmal ellenőrzöm: a mínusz 3 benne van, és tényleg igaz: 15 nagyobb, mint 11. A nulla nincs benne, és tényleg hamis: 6 nem nagyobb, mint 14.', show: ELL('x = −3 → 15 ≥ 11 ✓      x = 0 → 6 ≥ 14 ✗ (nincs is benne)') },
    ] },
    // 11
    { kicker: 'Egyenlőtlenségek', title: 'Megoldáshalmaz a számegyenesen', steps: [
      { say: 'Az egyenlőtlenség megoldása egy intervallum. A számegyenesen a mínusz 2 teli karika, mert a mínusz 2 is megoldás. A nyíl balra a végtelenbe tart.',
        show: [VONAL('n', -5, 5, [-2, 3]), { t: 'do', id: 'n', szakasz: [{ a: null, b: -2, zb: true, tone: 'blue', szint: 1, nev: 'x ≤ −2' }], delay: 1.5 }] },
      { say: 'Intervallummal: mínusz végtelentől mínusz 2-ig, a mínusz 2 felől zárt. A végtelen felől mindig nyitott a zárójel.', show: sor('blue', '1', 'x ≤ −2      ⟶      M = ]−∞; −2]') },
      { say: 'Kettős egyenlőtlenség: mínusz 5 kisebb, mint 3x plusz 1, ami kisebb vagy egyenlő 10. Mindhárom részből kivonok 1-et, aztán mindhármat elosztom 3-mal.', show: sor('purple', '2', '−5 < 3x + 1 ≤ 10   | − 1   ⟶   −6 < 3x ≤ 9   | : 3   ⟶   −2 < x ≤ 3') },
      { say: 'A számegyenesen: mínusz 2-nél üres karika, mert az nem megoldás, a 3-nál teli karika.',
        show: { t: 'do', id: 'n', szakasz: [{ a: -2, b: 3, za: false, zb: true, tone: 'green', szint: 2, nev: '−2 < x ≤ 3' }] } },
      { say: 'Intervallummal: mínusz 2-től 3-ig, balról nyitott, jobbról zárt. Az egész megoldások: mínusz 1, 0, 1, 2 és 3.', show: valasz('M = ]−2; 3]      egészek: −1; 0; 1; 2; 3') },
      { say: 'Ne feledd: szigorú jelnél üres karika és kifelé néző zárójel, megengedő jelnél teli karika és befelé néző zárójel.', show: jegyzet('&lt; , &gt;: üres karika, ] [      ≤ , ≥: teli karika, [ ]') },
    ] },
    // 12
    { kicker: 'Szöveges feladatok', title: 'A szöveges feladat receptje', steps: [
      { say: 'A szöveges feladatnál nem az egyenlet a nehéz, hanem a lefordítás. Mindig ugyanaz a recept. Először leírod, mit jelöl x. Aztán a többi mennyiséget kifejezed x-szel, ehhez a legjobb egy kis táblázat.',
        show: kiemelt('blue', 'A recept', 'x jelentése ⟶ <b>táblázat</b> ⟶ egyenlet ⟶ megoldás ⟶ ellenőrzés a <b>szövegben</b> ⟶ válasz') },
      { say: 'Az egyenlőséget a szövegben keresd: összesen, kétszer annyi, ugyanannyi. A végén pedig a szöveg alapján ellenőrzöl, és válaszmondatot írsz.', show: sor('purple', '=', 'az egyenlőség: „összesen”, „kétszer annyi”, „ugyanannyi”') },
      { say: 'Egy életkoros példa: az apa 42 éves, a fia 12. Hány év múlva lesz az apa háromszor olyan idős, mint a fia? Legyen k év múlva.', show: fej(['', 'most', 'k év múlva'], O3) },
      { say: 'Mindketten k évet öregszenek: az apa 42 plusz k, a fiú 12 plusz k éves lesz.', show: [tabla(['apa', '42', '42 + k'], O3), tabla(['fiú', '12', '12 + k'], O3)] },
      { say: 'Az egyenlet: 42 plusz k egyenlő 3-szor 12 plusz k. Ebből 42 plusz k egyenlő 36 plusz 3k, vagyis k egyenlő 3. Ellenőrzés: 3 év múlva az apa 45, a fiú 15, és 45 tényleg a 15 háromszorosa.',
        show: [sor('purple', '=', '42 + k = 3(12 + k)   ⟶   6 = 2k   ⟶   k = 3'), ELL('45 = 3 · 15')] },
    ] },
    // 13
    { kicker: 'Szöveges feladatok', title: 'Mozgás: út = sebesség · idő', steps: [
      { say: 'Mozgásnál egy képlet kell: az út egyenlő a sebesség szorozva az idővel. Vigyázz a mértékegységre: ha a sebesség kilométer per óra, az idő órában legyen!', show: kiemelt('blue', 'Mozgás', 's = v · t      (km/h ⟶ óra, km)      20 perc = 1/3 óra') },
      { say: 'Egy kerékpáros reggel 8-kor indul, 18 kilométer per órával. 10-kor ugyanonnan utána indul egy motoros, 54 kilométer per órával. Mikor éri utol?', show: fej(['', 'v (km/h)', 't (óra)', 's (km)'], O4) },
      { say: 'Legyen t a motoros ideje. A kerékpáros 2 órával tovább megy: t plusz 2 órát. Az út mindig a sebesség szorozva az idővel.', show: [tabla(['🚲', '18', 't + 2', '18(t + 2)'], O4), tabla(['🏍️', '54', 't', '54t'], O4)] },
      { say: 'Az egyenlőség: amikor utoléri, ugyanannyi utat tettek meg. 18-szor t plusz 2 egyenlő 54t. Ebből 36 egyenlő 36t, t egyenlő 1.', show: sor('purple', '=', '18(t + 2) = 54t   ⟶   18t + 36 = 54t   ⟶   t = 1') },
      { say: 'A motoros egy órát megy, tehát 11 órakor éri utol a kerékpárost, a kiindulóponttól 54 kilométerre. Ellenőrzés: a kerékpáros 3 óra alatt 3-szor 18, vagyis szintén 54 kilométert tesz meg.', show: [valasz('11 órakor, 54 km-re'), ELL('🚲 3 · 18 = 54 km,   🏍️ 1 · 54 = 54 km')] },
      { say: 'Ha egymással szemben indulnak, más az egyenlőség: a két út összege adja a távolságot.', show: jegyzet('Szemben indulnak: s₁ + s₂ = távolság.   Utolérés: s₁ = s₂.') },
    ] },
    // 14
    { kicker: 'Szöveges feladatok', title: 'Keverés és közös munka', steps: [
      { say: 'Keverésnél az oldott anyag mennyisége nem vész el. 300 gramm 10 százalékos sóoldathoz hány gramm 30 százalékosat öntsünk, hogy 22 százalékos legyen?', show: fej(['', 'oldat (g)', 'só (g)'], O3) },
      { say: 'Az első oldatban 30 gramm só van, a másodikban 0,3x, a keverékben 0,22-szer 300 plusz x.', show: [tabla(['10%', '300', '30'], O3), tabla(['30%', 'x', '0,3x'], O3), tabla(['22%', '300 + x', '0,22(300 + x)'], O3)] },
      { say: 'A só összesen ugyanannyi: 30 plusz 0,3x egyenlő 66 plusz 0,22x. Ebből 0,08x egyenlő 36, x egyenlő 450 gramm.', show: [sor('purple', '=', '30 + 0,3x = 0,22(300 + x)   ⟶   0,08x = 36   ⟶   x = 450 g'), ELL('30 + 135 = 165 = 0,22 · 750 ✓')] },
      { say: 'Közös munkánál nem az időket adod össze, hanem azt, hogy egy óra alatt mennyit végeznek. Ha az egyik csap 3 óra, a másik 6 óra alatt tölt meg egy medencét, egy óra alatt együtt egyharmad plusz egyhatod, vagyis a fele telik meg.',
        show: sor('blue', '⏱', `${T('1', '3')} + ${T('1', '6')} = ${T('1', '2')}      ⟶      együtt 2 óra`) },
      { say: 'Két hasznos önellenőrzés: a keverék töménysége a két kiinduló közé esik. Együtt pedig mindig gyorsabban végeznek, mint a gyorsabbik egyedül.', show: jegyzet('Keverék: 10% &lt; 22% &lt; 30% ✓      Közös munka: 2 óra &lt; 3 óra ✓') },
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Diophantosz', steps: [
      { say: 'És itt a videó eleji kérdés! Hány évet élt Diophantosz? Legyen x az életkora. Az élete részei összeadva kiadják az egész életét.', show: sor('blue', '?', 'x = Diophantosz életkora (év)') },
      { say: 'Gyerekkor x per 6, ifjúság x per 12, nőtlenül x per 7, aztán 5 év a fia születéséig, a fia élete x per 2, és még 4 év.', show: sor('purple', '=', `${T('x', '6')} + ${T('x', '12')} + ${T('x', '7')} + 5 + ${T('x', '2')} + 4 = x`) },
      { say: 'A nevezők legkisebb közös többszöröse 84. Szorozzunk vele minden tagot, az 5-öt és a 4-et is!', show: sor('blue', '1', '14x + 7x + 12x + 420 + 42x + 336 = 84x') },
      { say: 'Összevonva 75x plusz 756 egyenlő 84x. Ebből 9x egyenlő 756, x egyenlő 84.', show: sor('blue', '2', '75x + 756 = 84x   ⟶   9x = 756   ⟶   x = 84') },
      { say: 'Ellenőrzés: 14 plusz 7 plusz 12 plusz 5 plusz 42 plusz 4, az pont 84.', show: ELL('14 + 7 + 12 + 5 + 42 + 4 = 84') },
      { say: 'Diophantosz 84 évet élt. Az egyenletet 1700 éve sírkőre vésték: ennyire régi tudás az, amit most megtanultál.', show: valasz('Diophantosz <b>84</b> évet élt.') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a törtvonal előtti mínusz csak az első tagra vonatkozik. Pedig az egész számlálóra!', show: sor('red', '1', `− ${T('x − 3', '2')}   | · 2   ⟶   −(x − 3) = −x + 3,   nem −x − 3`) },
      { say: 'A második: a közös nevezővel szorzáskor kimarad egy egész szám. A jobb oldali 1-ből is 6 lesz!', show: sor('red', '2', 'közös nevezővel <b>minden tagot</b> szorozz, az egész számokat is') },
      { say: 'A harmadik: negatív számmal osztasz, és nem fordítod meg a relációjelet.', show: sor('red', '3', '−3x ≤ 12   ⟶   x ≥ −4,   nem x ≤ −4') },
      { say: 'A negyedik: ha az x kiesik, valaki x egyenlő nullát ír. Helyesen: azonosság vagy ellentmondás.', show: sor('red', '4', '0 · x = 5   ⟶   M = ∅,   nem x = 0') },
      { say: 'Az ötödik: a szöveges feladat végén elmarad a szöveges ellenőrzés és a válasz.', show: sor('red', '5', 'a végén: ellenőrzés a <b>szövegben</b> és válaszmondat') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A mérlegelv: mindkét oldallal ugyanazt, nullával nem szorzunk és nem osztunk.', show: sor('blue', '1', 'mérlegelv: mindkét oldallal ugyanazt (nem 0-val)') },
      { say: 'A sorrend: törtek, zárójelek, rendezés, osztás. A törtvonal láthatatlan zárójel.', show: sor('purple', '2', 'törtek ⟶ zárójelek ⟶ rendezés ⟶ osztás') },
      { say: 'Ha az x kiesik: azonosság, minden szám jó, vagy ellentmondás, nincs megoldás.', show: sor('green', '3', '0 · x = 0 ⟶ M = ℝ      0 · x = c ⟶ M = ∅') },
      { say: 'Egyenlőtlenségnél negatív számmal szorozva vagy osztva fordul a jel, és a megoldást számegyenesen, intervallummal adod meg.', show: sor('amber', '4', 'negatív szorzó ⟶ a jel fordul;   intervallum, számegyenes') },
      { say: 'Szöveges feladatnál: x jelentése, táblázat, egyenlet, ellenőrzés a szövegben, válasz.', show: sor('indigo', '5', 'x ⟶ táblázat ⟶ egyenlet ⟶ ellenőrzés ⟶ válasz') },
      { say: 'A következő videóban igazi érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
