// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/01-elsofoku-egyenletek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, lev, indok, kiemelt, jegyzet, eredmeny, valasz, feladat, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const T = tort;
// levezetés: új rész (elválasztó), második szín; MEGALL: a megállító doboz a megoldásnál eltűnik
const UJ = { uj: true }, LI = { tone: 'purple' }, UL = { uj: true, tone: 'purple' };
const MEGALL = { ...SZUNET().show, teljes: true, eltunik: true };
const telj = (e) => ({ ...e, teljes: true });
// széles bal oldalú levezetés (minden sorban ugyanakkora bal hasáb, így az egyenlőségjelek egymás alatt maradnak)
const SZ = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:760px;white-space:nowrap">${b}</span>`, j, muv, o);
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// kettős egyenlőtlenség egy sora: a < x ≤ b  (a két relációjel a sorok között egymás alatt áll)
const HARMAS = (a, x, b, muv) => lev(a, `<span style="display:inline-block;width:150px;text-align:center">${x}</span> ≤  ${b}`, muv, { jel: '&lt;', tone: 'purple' });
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
        show: [cs('m', { szin: [['b1', 'piros'], ['b2', 'piros'], ['b3', 'piros'], ['j9', 'piros'], ['j10', 'piros'], ['j11', 'piros']] }), lev('2x + 3', '11', '− 3')] },
      { say: 'Maradt két doboz a 8 golyóval szemben: 2x egyenlő 8. Ezt fogom elosztani 2-vel.',
        show: [cs('m', { rejt: ['b1', 'b2', 'b3', 'j9', 'j10', 'j11'] }), lev('2x', '8', ': 2')] },
      { say: 'A mérlegen: megfelezzük mindkét oldalt. Egy doboz, és vele szemben 4 golyó.',
        show: cs('m', { szin: [['x2', 'piros'], ['j5', 'piros'], ['j6', 'piros'], ['j7', 'piros'], ['j8', 'piros']] }) },
      { say: 'Egy doboz egyensúlyt tart 4 golyóval: x egyenlő 4.',
        show: [cs('m', { rejt: ['x2', 'j5', 'j6', 'j7', 'j8'] }), lev('x', '4')] },
      { say: 'Ellenőrzés: 2-szer 4 plusz 3, az 11. Pontosan a jobb oldal!', show: ELL('x = 4 → bal oldal: 2 · 4 + 3 = 11, jobb oldal: 11') },
    ] },
    // 5
    { kicker: 'A mérlegelv', title: 'Ekvivalens átalakítások', steps: [
      { say: 'Ezek a mérleg szabályai. Mindkét oldalhoz hozzáadhatod vagy kivonhatod ugyanazt. A gyakorlatban ez az átvitel a másik oldalra, ellentétes előjellel.', show: sor('blue', '1', 'mindkét oldalhoz ugyanazt adom / vonom ki   (átvitel ellentétes előjellel)') },
      { say: 'Mindkét oldalt szorozhatod vagy oszthatod ugyanazzal a számmal, de csak akkor, ha az nem nulla!', show: sor('purple', '2', 'mindkét oldalt ugyanazzal szorzom / osztom, ha az <b>nem 0</b>') },
      { say: 'Ezek az ekvivalens átalakítások: nem változtatják meg a megoldáshalmazt.', show: kiemelt('blue', 'Ekvivalens átalakítás', 'A megoldáshalmaz nem változik.') },
      { say: 'A biztos sorrend: először eltünteted a törteket, aztán felbontod a zárójeleket, utána az x-es tagokat az egyik oldalra, a számokat a másikra viszed, végül osztasz.', show: sor('green', '→', 'törtek ⟶ zárójelek ⟶ rendezés ⟶ osztás') },
    ] },
    // 6
    { kicker: 'A mérlegelv', title: 'Melyik oldalra gyűjtsem az x-eket?', steps: [
      { say: 'Egy tipp: az x-eket arra az oldalra gyűjtsd, ahol több van belőlük! Így nem lesz negatív az x együtthatója.', show: kiemelt('purple', 'Tipp', 'Az x-eket oda gyűjtsd, ahol <b>több</b> van belőlük!') },
      { say: 'Például: 2x plusz 7 egyenlő 5x mínusz 8. A jobb oldalon van több x, ezért jobbra gyűjtöm. Mindkét oldalból kivonok 2x-et.', show: lev('2x + 7', '5x − 8', '− 2x') },
      { say: 'A bal oldalon 7 marad, a jobb oldalon 3x mínusz 8. A mínusz 8-at is eltüntetem: mindkét oldalhoz hozzáadok 8-at.', show: lev('7', '3x − 8', '+ 8') },
      { say: '15 egyenlő 3x. Mindkét oldalt elosztom 3-mal.', show: lev('15', '3x', ': 3') },
      { say: 'Tehát 5 egyenlő x, vagyis x egyenlő 5. Mindegy, melyik oldalon áll az x!', show: [lev('5', 'x'), eredmeny('x = 5')] },
      { say: 'Ellenőrzés: a bal oldal 17, a jobb oldal 25 mínusz 8, az is 17.', show: ELL('x = 5 → bal oldal: 17, jobb oldal: 17') },
    ] },
    // 7
    { kicker: 'Zárójelek', title: 'Zárójel és mínuszjel', steps: [
      { say: 'Ha szám áll a zárójel előtt, a zárójelben minden tagot megszorzol vele. Ha mínusz, minden tag előjele megfordul.', show: kiemelt('purple', 'Zárójel előtt', '−3(2x − 5) = −6x + 15            −(4x − 7) = −4x + 7') },
      { say: 'Oldjuk meg: 4-szer x mínusz 3, mínusz 2-szer 3 mínusz x, egyenlő 3x plusz 3. Az első lépés a zárójelek felbontása.', show: lev('4(x − 3) − 2(3 − x)', '3x + 3', 'zárójelbontás') },
      { say: 'Figyelj a második zárójelre: mínusz 2-szer 3 az mínusz 6, mínusz 2-szer mínusz x az plusz 2x! Most összevonom a bal oldalt.', show: lev('4x − 12 − 6 + 2x', '3x + 3', 'összevonás') },
      { say: '6x mínusz 18 egyenlő 3x plusz 3. Mindkét oldalból kivonok 3x-et.', show: lev('6x − 18', '3x + 3', '− 3x') },
      { say: '3x mínusz 18 egyenlő 3. Mindkét oldalhoz hozzáadok 18-at.', show: lev('3x − 18', '3', '+ 18') },
      { say: '3x egyenlő 21. Osztok 3-mal: x egyenlő 7.', show: [lev('3x', '21', ': 3'), lev('x', '7')] },
      { say: 'Ellenőrzés: a bal oldal 4-szer 4, az 16, mínusz 2-szer mínusz 4, az plusz 8, összesen 24. A jobb oldal 21 plusz 3, az is 24.', show: ELL('x = 7 → bal oldal: 16 + 8 = 24, jobb oldal: 24') },
    ] },
    // 8
    { kicker: 'Törtek', title: 'Törtek eltüntetése', steps: [
      { say: 'Ha törtek vannak az egyenletben, szorozd meg az egész egyenletet a nevezők legkisebb közös többszörösével. Minden tagot!', show: kiemelt('blue', 'Törtek eltüntetése', 'Szorozz a közös nevezővel – <b>minden tagot</b>, a jobb oldalt is!') },
      { say: 'Példa: 2x mínusz 1 per 3, mínusz x plusz 2 per 2, egyenlő 1. A közös nevező 6, mindkét oldalt megszorzom 6-tal.', show: lev(`${T('2x − 1', '3')} − ${T('x + 2', '2')}`, '1', '· 6') },
      { say: 'Az első törtből 2-szer 2x mínusz 1 lesz, a másodikból 3-szor x plusz 2. És a jobb oldali 1-ből 6! Figyeld: a törtvonal zárójelként fogja össze a számlálót.', show: lev('2(2x − 1) − 3(x + 2)', '6', 'zárójelbontás') },
      { say: 'A mínusz a második zárójel minden tagjára vonatkozik: mínusz 3x mínusz 6. Összevonok.', show: lev('4x − 2 − 3x − 6', '6', 'összevonás') },
      { say: 'x mínusz 8 egyenlő 6. Mindkét oldalhoz hozzáadok 8-at: x egyenlő 14.', show: [lev('x − 8', '6', '+ 8'), lev('x', '14')] },
      { say: 'Ellenőrzés: 27 per 3 az 9, 16 per 2 az 8. 9 mínusz 8 az 1.', show: ELL(`x = 14 → bal oldal: ${T('27', '3')} − ${T('16', '2')} = 9 − 8 = 1, jobb oldal: 1`) },
      { say: 'Tizedes törtnél ugyanez a trükk: szorozz 10-zel vagy 100-zal, és egész számokkal dolgozhatsz.', show: jegyzet('Tizedes törtnél: szorozz 10-zel vagy 100-zal, és egész számokkal dolgozhatsz!') },
    ] },
    // 9
    { kicker: 'Különleges esetek', title: 'Ha az x kiesik', steps: [
      { say: 'Előfordul, hogy az összevonás után eltűnik az x. Ez nem hiba! Két eset lehet.', show: kiemelt('purple', '0 · x = c', 'Az x kiesett: azonosság vagy ellentmondás.') },
      { say: 'Az első: 2-szer 3x mínusz 4, mínusz 6x egyenlő mínusz 8. Felbontom a zárójelet.', show: lev('2(3x − 4) − 6x', '−8', 'zárójelbontás') },
      { say: '6x mínusz 8 mínusz 6x egyenlő mínusz 8. A 6x és a mínusz 6x kiesik, marad: mínusz 8 egyenlő mínusz 8. Ez mindig igaz!', show: [lev('6x − 8 − 6x', '−8', 'összevonás'), lev('−8', '−8', 'mindig igaz')] },
      { say: 'Ez azonosság: bármilyen számot írsz x helyére, igaz lesz. A megoldáshalmaz az összes valós szám.', show: sor('green', '✓', 'azonosság:   0 · x = 0      ⟶      M = ℝ') },
      { say: 'A második: 4-szer x plusz 1, mínusz 2-szer 2x mínusz 3, egyenlő 5. Megint felbontom a zárójeleket.', show: lev('4(x + 1) − 2(2x − 3)', '5', 'zárójelbontás', LI) },
      { say: '4x plusz 4, mínusz 4x plusz 6, egyenlő 5. A 4x kiesik, marad: 10 egyenlő 5.', show: [lev('4x + 4 − 4x + 6', '5', 'összevonás', LI), lev('10', '5', 'soha nem igaz', LI)] },
      { say: 'Ez ellentmondás: semmilyen x-re nem igaz. Nincs megoldás, a megoldáshalmaz üres.', show: sor('red', '✗', 'ellentmondás:   0 · x = 5      ⟶      M = ∅') },
      { say: 'Ilyenkor ne írd, hogy x egyenlő nulla! Az x eltűnt, a kérdés csak az, hogy igaz vagy hamis a maradék.', show: jegyzet('Ha az x kiesik, a válasz nem x = 0, hanem M = ℝ vagy M = ∅!') },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg a három egyenletet: 3-szor x mínusz 2, mínusz x mínusz 4, egyenlő 10. Aztán x plusz 1 per 4, mínusz x mínusz 2 per 6, egyenlő 1. Végül 2-szer x plusz 3 egyenlő 2x plusz 5. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 1, null, null, `Oldd meg a valós számok halmazán!\na)  3(x − 2) − (x − 4) = 10      b)  ${T('x + 1', '4')} − ${T('x − 2', '6')} = 1      c)  2(x + 3) = 2x + 5`)), MEGALL], pause: 5 },
      { say: 'Az a) rész. Felbontom a zárójeleket. A mínusz a második zárójel előtt minden előjelet megfordít: mínusz x plusz 4.', show: [lev('3(x − 2) − (x − 4)', '10', 'zárójelbontás'), lev('3x − 6 − x + 4', '10', 'összevonás')] },
      { say: 'Összevonva 2x mínusz 2 egyenlő 10. Mindkét oldalhoz hozzáadok 2-t: 2x egyenlő 12.', show: [lev('2x − 2', '10', '+ 2'), lev('2x', '12', ': 2')] },
      { say: 'Osztok 2-vel: x egyenlő 6.', show: lev('x', '6') },
      { say: 'A c) részben felbontom a zárójelet: 2x plusz 6 egyenlő 2x plusz 5. Kivonok mindkét oldalból 2x-et: 6 egyenlő 5. Ez ellentmondás, nincs megoldás.', show: [lev('2(x + 3)', '2x + 5', 'zárójelbontás', UL), lev('2x + 6', '2x + 5', '− 2x', LI), lev('6', '5', 'ellentmondás:  M = ∅', LI)] },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.: a törtes egyenlet', steps: [
      { say: 'Maradt a b) rész, a törtes egyenlet. A 4 és a 6 legkisebb közös többszöröse 12, mindkét oldalt 12-vel szorzom.', show: lev(`${T('x + 1', '4')} − ${T('x − 2', '6')}`, '1', '· 12') },
      { say: 'Az első törtből 3-szor x plusz 1, a másodikból 2-szer x mínusz 2, a jobb oldali 1-ből 12 lesz.', show: lev('3(x + 1) − 2(x − 2)', '12', 'zárójelbontás') },
      { say: 'Felbontva 3x plusz 3, mínusz 2x plusz 4. Mínusz 2-szer mínusz 2 az plusz 4!', show: lev('3x + 3 − 2x + 4', '12', 'összevonás') },
      { say: 'x plusz 7 egyenlő 12. Kivonok 7-et: x egyenlő 5.', show: [lev('x + 7', '12', '− 7'), lev('x', '5')] },
      { say: 'Ellenőrzés: 6 per 4 az 1,5, 3 per 6 az 0,5, a különbségük 1.', show: ELL(`x = 5 → ${T('6', '4')} − ${T('3', '6')} = 1,5 − 0,5 = 1`) },
      { say: 'A három válasz: az a) részben 6, a b) részben 5, a c) részben nincs megoldás.', show: valasz('a)  x = <b>6</b>          b)  x = <b>5</b>          c)  M = <b>∅</b>') },
    ] },
    // 12
    { kicker: 'Egyenlőtlenségek', title: 'Az irányváltás szabálya', steps: [
      { say: 'Az egyenlőtlenséget ugyanígy oldod meg, mint az egyenletet, egyetlen különbséggel.', show: kiemelt('amber', 'Az egyetlen különbség', 'Ha <b>negatív</b> számmal szorzol vagy osztasz, a relációjel <b>megfordul</b>!') },
      { say: 'Miért? 2 kisebb, mint 5. Szorozzuk meg mindkettőt mínusz 1-gyel: mínusz 2 és mínusz 5. De a mínusz 2 a nagyobb! A negatív szorzás tükrözi a számegyenest.', show: sor('purple', '!', '2 < 5      | · (−1)      ⟶      −2 > −5') },
      { say: 'Példa: 3-szor 2 mínusz x nagyobb vagy egyenlő, mint x plusz 14. Felbontom a zárójelet.', show: lev('3(2 − x)', 'x + 14', 'zárójelbontás', { jel: '≥' }) },
      { say: '6 mínusz 3x nagyobb vagy egyenlő, mint x plusz 14. Az x-eket jobbra viszem, ahol pozitív lesz az együtthatójuk: mindkét oldalhoz hozzáadok 3x-et.', show: lev('6 − 3x', 'x + 14', '+ 3x', { jel: '≥' }) },
      { say: '6 nagyobb vagy egyenlő, mint 4x plusz 14. Kivonok 14-et.', show: lev('6', '4x + 14', '− 14', { jel: '≥' }) },
      { say: 'Mínusz 8 nagyobb vagy egyenlő, mint 4x. Most 4-gyel osztok. A 4 pozitív, ezért a jel marad. Mínusz 2 nagyobb vagy egyenlő, mint x.', show: [lev('−8', '4x', ': 4,  a jel marad', { jel: '≥' }), lev('−2', 'x', null, { jel: '≥' })] },
      { say: 'Próbaszámmal ellenőrzöm: a mínusz 3 benne van, és tényleg igaz: 15 nagyobb, mint 11. A nulla nincs benne, és tényleg hamis: 6 nem nagyobb, mint 14.', show: ELL('x = −3 → 15 ≥ 11 ✓      x = 0 → 6 ≥ 14 ✗ (nincs is benne)') },
    ] },
    // 13
    { kicker: 'Egyenlőtlenségek', title: 'Megoldáshalmaz a számegyenesen', steps: [
      { say: 'Az egyenlőtlenség megoldása egy intervallum. A számegyenesen a mínusz 2 teli karika, mert a mínusz 2 is megoldás. A nyíl balra a végtelenbe tart.',
        show: [VONAL('n', -5, 5, [-2, 3]), { t: 'do', id: 'n', szakasz: [{ a: null, b: -2, zb: true, tone: 'blue', szint: 1, nev: 'x ≤ −2' }], delay: 1.5 }] },
      { say: 'Intervallummal: mínusz végtelentől mínusz 2-ig, a mínusz 2 felől zárt. A végtelen felől mindig nyitott a zárójel.', show: sor('blue', '1', 'x ≤ −2      ⟶      M = ]−∞; −2]') },
      { say: 'Kettős egyenlőtlenség: mínusz 5 kisebb, mint 3x plusz 1, ami kisebb vagy egyenlő 10. Itt mindhárom részből kivonok 1-et.', show: HARMAS('−5', '3x + 1', '10', '− 1') },
      { say: 'Mínusz 6 kisebb, mint 3x, ami kisebb vagy egyenlő 9. Mindhárom részt elosztom 3-mal, ami pozitív. Tehát mínusz 2 kisebb, mint x, ami kisebb vagy egyenlő 3.', show: [HARMAS('−6', '3x', '9', ': 3'), HARMAS('−2', 'x', '3')] },
      { say: 'A számegyenesen: mínusz 2-nél üres karika, mert az nem megoldás, a 3-nál teli karika.',
        show: { t: 'do', id: 'n', szakasz: [{ a: -2, b: 3, za: false, zb: true, tone: 'green', szint: 2, nev: '−2 < x ≤ 3' }] } },
      { say: 'Intervallummal: mínusz 2-től 3-ig, balról nyitott, jobbról zárt. Az egész megoldások: mínusz 1, 0, 1, 2 és 3.', show: valasz('M = ]−2; 3]      egészek: −1; 0; 1; 2; 3') },
      { say: 'Ne feledd: szigorú jelnél üres karika és kifelé néző zárójel, megengedő jelnél teli karika és befelé néző zárójel.', show: jegyzet('&lt; , &gt;: üres karika, ] [      ≤ , ≥: teli karika, [ ]') },
    ] },
    // 14
    { kicker: 'Szöveges feladatok', title: 'A szöveges feladat receptje', steps: [
      { say: 'A szöveges feladatnál nem az egyenlet a nehéz, hanem a lefordítás. Mindig ugyanaz a recept. Először leírod, mit jelöl x. Aztán a többi mennyiséget kifejezed x-szel, ehhez a legjobb egy kis táblázat.',
        show: kiemelt('blue', 'A recept', 'x jelentése ⟶ <b>táblázat</b> ⟶ egyenlet ⟶ megoldás<br>⟶ ellenőrzés a <b>szövegben</b> ⟶ válasz') },
      { say: 'Az egyenlőséget a szövegben keresd: összesen, kétszer annyi, ugyanannyi. A végén pedig a szöveg alapján ellenőrzöl, és válaszmondatot írsz.', show: sor('purple', '=', 'az egyenlőség: „összesen”, „kétszer annyi”, „ugyanannyi”') },
    ] },
    // 15
    { kicker: 'Szöveges feladatok', title: 'Példa: életkorok', steps: [
      { say: 'Nézzünk egy életkoros példát: az apa 42 éves, a fia 12. Hány év múlva lesz az apa háromszor olyan idős, mint a fia? Legyen k év múlva.', show: fej(['', 'most', 'k év múlva'], O3) },
      { say: 'Mindketten k évet öregszenek: az apa 42 plusz k, a fiú 12 plusz k éves lesz.', show: [tabla(['apa', '42', '42 + k'], O3), tabla(['fiú', '12', '12 + k'], O3)] },
      { say: 'Az apa háromszor annyi idős, mint a fia: 42 plusz k egyenlő 3-szor 12 plusz k. Felbontom a zárójelet.', show: lev('42 + k', '3(12 + k)', 'zárójelbontás') },
      { say: '42 plusz k egyenlő 36 plusz 3k. Kivonok k-t és 36-ot is: 6 egyenlő 2k. Osztok 2-vel: 3 egyenlő k.', show: [lev('42 + k', '36 + 3k', '− k,   − 36'), lev('6', '2k', ': 2'), lev('3', 'k')] },
      { say: 'Ellenőrzés: 3 év múlva az apa 45, a fiú 15, és 45 tényleg a 15 háromszorosa. Tehát 3 év múlva.', show: [ELL('45 = 3 · 15'), valasz('<b>3 év</b> múlva')] },
    ] },
    // 16
    { kicker: 'Szöveges feladatok', title: 'Mozgás: út = sebesség · idő', steps: [
      { say: 'Mozgásnál egy képlet kell: az út egyenlő a sebesség szorozva az idővel. Vigyázz a mértékegységre: ha a sebesség kilométer per óra, az idő órában legyen!', show: kiemelt('blue', 'Mozgás', 's = v · t      (km/h ⟶ óra, km)      20 perc = 1/3 óra') },
      { say: 'Egy kerékpáros reggel 8-kor indul, 18 kilométer per órával. 10-kor ugyanonnan utána indul egy motoros, 54 kilométer per órával. Mikor éri utol?', show: fej(['', 'v (km/h)', 't (óra)', 's (km)'], O4) },
      { say: 'Legyen t a motoros ideje. A kerékpáros 2 órával tovább megy: t plusz 2 órát. Az út mindig a sebesség szorozva az idővel.', show: [tabla(['🚲', '18', 't + 2', '18(t + 2)'], O4), tabla(['🏍️', '54', 't', '54t'], O4)] },
    ] },
    // 17
    { kicker: 'Szöveges feladatok', title: 'Mozgás: utolérés', steps: [
      { say: 'Hol van az egyenlőség? Amikor utoléri, ugyanannyi utat tettek meg. A kerékpáros útja 18-szor t plusz 2, a motorosé 54t.', show: sor('purple', '=', 'utolérés: ugyanannyi út      🚲 18(t + 2)      🏍️ 54t') },
      { say: 'Az egyenlet: 18-szor t plusz 2 egyenlő 54t. Felbontom a zárójelet.', show: lev('18(t + 2)', '54t', 'zárójelbontás') },
      { say: '18t plusz 36 egyenlő 54t. Kivonok 18t-t: 36 egyenlő 36t. Osztok 36-tal: 1 egyenlő t.', show: [lev('18t + 36', '54t', '− 18t'), lev('36', '36t', ': 36'), lev('1', 't')] },
      { say: 'A motoros egy órát megy, tehát 11 órakor éri utol a kerékpárost, a kiindulóponttól 54 kilométerre. Ellenőrzés: a kerékpáros 3 óra alatt 3-szor 18, vagyis szintén 54 kilométert tesz meg.', show: [valasz('11 órakor, 54 km-re'), ELL('🚲 3 · 18 = 54 km,   🏍️ 1 · 54 = 54 km')] },
      { say: 'Ha egymással szemben indulnak, más az egyenlőség: a két út összege adja a távolságot.', show: jegyzet('Szemben indulnak: s₁ + s₂ = távolság.   Utolérés: s₁ = s₂.') },
    ] },
    // 18
    { kicker: 'Szöveges feladatok', title: 'Keverés: az oldott anyag nem vész el', steps: [
      { say: 'Keverésnél az oldott anyag mennyisége nem vész el. 300 gramm 10 százalékos sóoldathoz hány gramm 30 százalékosat öntsünk, hogy 22 százalékos legyen?', show: fej(['', 'oldat (g)', 'só (g)'], O3) },
      { say: 'Az első oldatban 30 gramm só van, a másodikban 0,3x, a keverékben 0,22-szer 300 plusz x.', show: [tabla(['10%', '300', '30'], O3), tabla(['30%', 'x', '0,3x'], O3), tabla(['22%', '300 + x', '0,22(300 + x)'], O3)] },
      { say: 'A só összesen ugyanannyi: 30 plusz 0,3x egyenlő 0,22-szer 300 plusz x. Felbontom a zárójelet.', show: lev('30 + 0,3x', '0,22(300 + x)', 'zárójelbontás') },
      { say: '30 plusz 0,3x egyenlő 66 plusz 0,22x. Kivonok 0,22x-et és 30-at is.', show: lev('30 + 0,3x', '66 + 0,22x', '− 0,22x,   − 30') },
      { say: '0,08x egyenlő 36. Osztok 0,08-dal: x egyenlő 450.', show: [lev('0,08x', '36', ': 0,08'), lev('x', '450')] },
      { say: 'Ellenőrzés: 30 meg 135 gramm só az 165, és a 750 grammos keveréknek a 22 százaléka is 165. Tehát 450 gramm kell. Hasznos önellenőrzés, hogy a keverék töménysége a két kiinduló közé esik.', show: [ELL('30 + 135 = 165 = 0,22 · 750'), valasz('<b>450 g</b> 30%-os oldat      (10% &lt; 22% &lt; 30%)')] },
    ] },
    // 19
    { kicker: 'Szöveges feladatok', title: 'Közös munka: az 1 óra alatti részek', steps: [
      { say: 'Közös munkánál nem az időket adod össze, hanem azt, hogy egy óra alatt mennyit végeznek.', show: kiemelt('blue', 'Közös munka', 'Az <b>1 óra alatt</b> elvégzett részeket add össze, ne az időket!') },
      { say: 'Az egyik csap 3 óra, a másik 6 óra alatt tölt meg egy medencét. Egy óra alatt az első a medence harmadát, a második a hatodát tölti meg.', show: sor('blue', '⏱', `1 óra alatt:   1. csap ${T('1', '3')} rész,   2. csap ${T('1', '6')} rész`) },
      { say: 'Nyissuk meg mindkettőt, és teljen meg a medence x óra alatt! x harmad plusz x hatod egyenlő 1, mert az egész medence 1. Szorzok 6-tal.', show: lev(`${T('x', '3')} + ${T('x', '6')}`, '1', '· 6') },
      { say: '2x plusz x egyenlő 6, vagyis 3x egyenlő 6.', show: [lev('2x + x', '6', 'összevonás'), lev('3x', '6', ': 3')] },
      { say: 'Osztok 3-mal: x egyenlő 2. Együtt 2 óra alatt telik meg a medence.', show: [lev('x', '2'), valasz('együtt <b>2 óra</b>')] },
      { say: 'Ellenőrzés: 2 óra alatt az első csap kétharmadot, a második két hatodot, vagyis egyharmadot tölt meg, ez együtt az egész.', show: ELL(`${T('2', '3')} + ${T('2', '6')} = 1`) },
      { say: 'Önellenőrzés: együtt mindig gyorsabban végeznek, mint a gyorsabbik egyedül.', show: jegyzet('Együtt gyorsabbak, mint a gyorsabbik egyedül: 2 óra &lt; 3 óra ✓') },
    ] },
    // 20
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Diophantosz', steps: [
      { say: 'És itt a videó eleji kérdés! Hány évet élt Diophantosz? Legyen x az életkora. Az élete részei összeadva kiadják az egész életét.', show: sor('blue', '?', 'x = Diophantosz életkora (év)') },
      { say: 'Gyerekkor x per 6, ifjúság x per 12, nőtlenül x per 7, aztán 5 év a fia születéséig, a fia élete x per 2, és még 4 év. A nevezők legkisebb közös többszöröse 84: ezzel szorzok minden tagot, az 5-öt és a 4-et is!', show: SZ(`${T('x', '6')} + ${T('x', '12')} + ${T('x', '7')} + 5 + ${T('x', '2')} + 4`, 'x', '· 84') },
      { say: '14x plusz 7x plusz 12x plusz 420 plusz 42x plusz 336 egyenlő 84x. A bal oldalt összevonom.', show: SZ('14x + 7x + 12x + 420 + 42x + 336', '84x', 'összevonás') },
      { say: '75x plusz 756 egyenlő 84x. Mindkét oldalból kivonok 75x-et.', show: SZ('75x + 756', '84x', '− 75x') },
      { say: '756 egyenlő 9x. Osztok 9-cel: 84 egyenlő x.', show: [SZ('756', '9x', ': 9'), SZ('84', 'x')] },
      { say: 'Ellenőrzés: 14 plusz 7 plusz 12 plusz 5 plusz 42 plusz 4, az pont 84.', show: ELL('14 + 7 + 12 + 5 + 42 + 4 = 84') },
      { say: 'Diophantosz 84 évet élt. Az egyenletet 1700 éve sírkőre vésték: ennyire régi tudás az, amit most megtanultál.', show: valasz('Diophantosz <b>84</b> évet élt.') },
    ] },
    // 21
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a törtvonal előtti mínusz csak az első tagra vonatkozik. Pedig az egész számlálóra!', show: sor('red', '1', `− ${T('x − 3', '2')}   | · 2   ⟶   −(x − 3) = −x + 3,   nem −x − 3`) },
      { say: 'A második: a közös nevezővel szorzáskor kimarad egy egész szám. A jobb oldali 1-ből is 6 lesz!', show: sor('red', '2', 'közös nevezővel <b>minden tagot</b> szorozz, az egész számokat is') },
      { say: 'A harmadik: negatív számmal osztasz, és nem fordítod meg a relációjelet.', show: sor('red', '3', '−3x ≤ 12   ⟶   x ≥ −4,   nem x ≤ −4') },
      { say: 'A negyedik: ha az x kiesik, valaki x egyenlő nullát ír. Helyesen: azonosság vagy ellentmondás.', show: sor('red', '4', '0 · x = 5   ⟶   M = ∅,   nem x = 0') },
      { say: 'Az ötödik: a szöveges feladat végén elmarad a szöveges ellenőrzés és a válasz.', show: sor('red', '5', 'a végén: ellenőrzés a <b>szövegben</b> és válaszmondat') },
    ] },
    // 22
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
