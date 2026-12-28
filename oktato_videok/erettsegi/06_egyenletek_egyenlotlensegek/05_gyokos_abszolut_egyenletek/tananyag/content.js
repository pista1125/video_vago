// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.5 Négyzetgyökös és abszolútértékes egyenletek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/05-gyokos-abszolut-egyenletek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
// Az abszolútértékről a 3.3, a √(x²) = |x| azonosságról a 4.2 videó már szólt: itt csak visszautalunk, a példák újak.
// A hamis gyök grafikonja saját svg: ../abrak65.js (koord).
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, tort, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak65');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X12 = 'x<sub>1,2</sub>', X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html) => sor('blue', '≥', '<b>Kikötés:</b>  ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 60, koz: 80, big, ...o });

// ---- A fejtörő grafikonja: y = √(x + 2) és y = x; a négyzetre emelés után az alsó ág (y = −√(x + 2)) is „beköszön” ----
//   kulcsok: g (y = √(x + 2)), e (y = x), h (y = −√(x + 2), szaggatott), P (2; 2) valódi, Q (−1; −1) hamis
const HAMIS_GRAF = koord({ from: -3, to: 4, lo: -3, hi: 4, w: 620, h: 600, xjel: [-1, 2], yjel: [2],
  gorbek: [
    { k: 'g', f: (x) => Math.sqrt(x + 2), a: -2, nev: 'y = √(x + 2)', nx: 2.9, ny: 1.6 },
    { k: 'e', f: (x) => x, szin: A.TON.blue, nev: 'y = x', nx: 2.3, ny: 3.5 },
    { k: 'h', f: (x) => -Math.sqrt(x + 2), a: -2, szin: A.TON.red, szagg: true, nev: 'y = −√(x + 2)', nx: 2.1, ny: -2.55 },
  ],
  pontok: [
    { k: 'P', x: 2, y: 2, szin: A.TON.green, nev: '(2; 2)', dx: -62, dy: -26 },
    { k: 'Q', x: -1, y: -1, szin: A.TON.red, nev: '(−1; −1)', dx: 10, dy: 50 },
  ] });

module.exports = {
  id: 'erettsegi_6_5_gyokos_abszolut_egyenletek',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Négyzetgyökös és abszolútértékes egyenletek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a négyzetgyökös és az abszolútértékes egyenletek jönnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Melyik az a szám, amelyik egyenlő a nála 2-vel nagyobb szám négyzetgyökével? Vagyis: x egyenlő gyök alatt x plusz 2.',
      show: [{ t: 'iras', text: 'x = √(x + 2)', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Aki négyzetre emel, két számot kap. De csak az egyik jó! A videóban kiderül, miért.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a gyökös egyenlet négy lépése, a hamis gyök, az abszolútérték mint távolság, és a két téma közötti híd.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A gyökös egyenlet 4 lépése', szo: 'négy lépése' },
        { html: 'A hamis gyök', szo: 'hamis' },
        { html: 'Abszolútérték = távolság', szo: 'távolság' },
        { html: '√(x²) = |x|', szo: 'híd' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.5', title: 'Négyzetgyökös és abszolútértékes egyenletek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Középszinten ez a téma ritkábban jön, de amikor jön, könnyű pontokat ad.', show: kiemelt('blue', 'Ritka, de biztos pont', 'I. részben 2 pont, II. részben 5–7 pont.') },
      { say: 'Az első részben egy rövid abszolútértékes egyenlet: például abszolútérték x mínusz 4 egyenlő 1. Ez 2 pont.', show: sor('green', '1', 'I. rész:   |x − 4| = 1   – 2 pont') },
      { say: 'A második rész első feladatában egy gyökös egyenlet, ahol a négyzetre emelés után másodfokú egyenlet jön. Ez 7 pont is lehet.', show: sor('purple', '2', 'II. rész, 13. b):   √(2x + 7) = x − 4   – 7 pont') },
      { say: 'A gyökös egyenletnél az ellenőrzés külön pontot ér. Aki kihagyja, pontot veszít, és sokszor egy hamis gyököt is benne hagy a válaszban.', show: jegyzet('Gyökös egyenletnél az <b>ellenőrzés</b> külön pontot ér!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mit tud a négyzetgyök?', steps: [
      { say: 'Egy kis ismétlés a 4.2-es videóból. Egy nemnegatív a szám négyzetgyöke az a nemnegatív szám, amelynek a négyzete a.', show: kiemelt('blue', 'Négyzetgyök', `√a az a <b>nemnegatív</b> szám, amelynek a négyzete a   (a ≥ 0)`) },
      { say: 'Ebből két szabály jön. Az első: a gyök alatt nem állhat negatív szám.', show: sor('blue', '1', 'a gyök alatt:   f(x) ≥ 0   ⟶   ez a <b>kikötés</b>') },
      { say: 'A második: a gyök értéke sem lehet negatív. A gyök alatt 9 az 3, és nem plusz-mínusz 3!', show: sor('purple', '2', 'a gyök értéke:   √(f(x)) ≥ 0,      √9 = 3,   nem ±3') },
      { say: 'Ebből azonnal látszik: a gyök alatt x plusz 4 egyenlő mínusz 2 egyenletnek nincs megoldása. Itt meg sem kell próbálni a négyzetre emelést.', show: sor('red', '∅', '√(x + 4) = −2   ⟶   nincs megoldás, mert a gyök nem lehet negatív') },
      { say: 'Ha valaki mégis négyzetre emel, x egyenlő 0 jön ki. Visszahelyettesítve a gyök alatt 4, az 2, és nem mínusz 2.', show: HAMIS('x = 0 → bal oldal: √4 = 2, jobb oldal: −2 ✗') },
    ] },
    // 4
    { kicker: 'Módszer', title: 'A négyzetgyökös egyenlet 4 lépése', steps: [
      { say: 'Minden középszintű gyökös egyenlet ugyanazzal a négy lépéssel megy.', show: kiemelt('blue', 'A 4 lépés', 'kikötés ⟶ izolálás ⟶ négyzetre emelés ⟶ <b>ellenőrzés</b>') },
      { say: 'Nézzük egy egyszerű példán: gyök alatt 3x plusz 1 egyenlő 5.', show: sor('indigo', '?', '√(3x + 1) = 5') },
      { say: 'Első lépés a kikötés: 3x plusz 1 nem lehet negatív, tehát x legalább mínusz egyharmad.', show: KIK('3x + 1 ≥ 0   ⟶   x ≥ −1/3') },
      { say: 'A gyök már egyedül áll a bal oldalon, ez az izolálás. Mindkét oldalt négyzetre emeljük: a bal oldalon eltűnik a gyök, marad 3x plusz 1, a jobb oldalon 5 a négyzeten, az 25.', show: [lev('√(3x + 1)', '5', 'négyzetre emelés'), lev('3x + 1', '25', '− 1')] },
      { say: 'Mindkét oldalból kivonunk 1-et: 3x egyenlő 24. Osztunk 3-mal: x egyenlő 8.', show: [lev('3x', '24', ': 3'), lev('x', '8')] },
      { say: 'És az ellenőrzés: gyök alatt 25, az 5. A jobb oldal is 5.', show: ELL('x = 8 → bal oldal: √25 = 5, jobb oldal: 5 ✓') },
    ] },
    // 5
    { kicker: 'Módszer', title: 'Először izolálj!', steps: [
      { say: 'Mi a helyzet, ha a gyök mellett más is van? 2-szer gyök alatt x mínusz 3, plusz 1 egyenlő 9.', show: sor('indigo', '?', '2√(x − 3) + 1 = 9') },
      { say: 'A kikötés: x legalább 3.', show: KIK('x − 3 ≥ 0   ⟶   x ≥ 3') },
      { say: 'Ne emelj rögtön négyzetre! Előbb vonj ki mindkét oldalból 1-et: 2-szer gyök alatt x mínusz 3 egyenlő 8.', show: [lev('2√(x − 3) + 1', '9', '− 1'), lev('2√(x − 3)', '8', ': 2')] },
      { say: 'Aztán oszd el mindkét oldalt 2-vel! Így a gyök egyedül marad: gyök alatt x mínusz 3 egyenlő 4.', show: lev('√(x − 3)', '4', 'négyzetre emelés') },
      { say: 'Most jöhet a négyzetre emelés: x mínusz 3 egyenlő 16. Hozzáadunk 3-at: x egyenlő 19.', show: [lev('x − 3', '16', '+ 3'), lev('x', '19')] },
      { say: 'Ellenőrzés: gyök alatt 16 az 4, kétszer 4 plusz 1, az 9. Jó!', show: ELL('x = 19 → bal oldal: 2 · 4 + 1 = 9, jobb oldal: 9 ✓') },
      { say: 'Ha izolálás nélkül emelsz négyzetre, a bal oldalon egy kéttagú kifejezés négyzete lesz, és a kétszeres szorzatban megmarad a gyök. Abból nem jutsz ki!', show: jegyzet('Izolálás nélkül a gyök a kétszeres szorzatban <b>megmarad</b>!') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: x = √(x + 2)', steps: [
      { say: 'És itt a videó eleji kérdés! x egyenlő gyök alatt x plusz 2. A gyök egyedül áll, emeljük négyzetre!', show: lev('x', '√(x + 2)', 'négyzetre emelés') },
      { say: 'A négyzetre emelés után: x négyzet egyenlő x plusz 2. Mindent a bal oldalra viszünk, kivonunk x-et és 2-t: x négyzet mínusz x mínusz 2 egyenlő nulla.', show: [lev(N('x'), 'x + 2', '− x − 2'), lev(`${N('x')} − x − 2`, '0', 'megoldóképlet')] },
      { say: 'Jön a megoldóképlet: 1 plusz-mínusz gyök alatt 1 plusz 8, osztva 2-vel. A gyök alatt 9 van, a gyöke 3.', show: [lev(X12, tort('1 ± √(1 + 8)', '2'), '√9 = 3'), lev(X12, tort('1 ± 3', '2'))] },
      { say: 'Plusszal: 4 per 2, az egyik gyök 2. Mínusszal: mínusz 2 per 2, a másik gyök mínusz 1.', show: [lev(X1, '2'), lev(X2, '−1')] },
      { say: 'Most jön a döntő lépés, az ellenőrzés. x egyenlő 2: a bal oldal 2, a jobb oldal gyök alatt 4, az is 2.', show: ELL('x = 2 → bal oldal: 2, jobb oldal: √4 = 2 ✓') },
      { say: 'x egyenlő mínusz 1: a bal oldal mínusz 1, a jobb oldal gyök alatt 1, az plusz 1. Nem egyenlő! A mínusz 1 hamis gyök.', show: HAMIS('x = −1 → bal oldal: −1, jobb oldal: √1 = 1 ✗   hamis gyök') },
      { say: 'Tehát a fejtörő válasza: egyetlen ilyen szám van, a 2.', show: valasz('x = <b>2</b>   (a −1 hamis gyök)') },
    ] },
    // 7
    { kicker: 'A hamis gyök', title: 'Honnan jön a hamis gyök?', steps: [
      { say: 'Nézzük meg grafikonon! A lila görbe a gyök alatt x plusz 2 függvény, a kék egyenes az y egyenlő x.',
        show: [{ ...A.abra('g', HAMIS_GRAF, 'koordináta-rendszer: y = √(x + 2) és y = x grafikonja'), bal: true, w: 620 }, cs('g', { mutat: ['g', 'e'] }), sor('blue', '1', 'y = √(x + 2)   és   y = x')] },
      { say: 'A két grafikon egyetlen pontban metszi egymást: a 2; 2 pontban. Ez az egyenlet megoldása.', show: [cs('g', { mutat: ['P'] }), sor('green', '2', 'egy metszéspont:   x = 2')] },
      { say: 'Négyzetre emeléskor elveszítjük a gyök előjelét. Az y négyzet egyenlő x plusz 2 egyenletet a görbe tükörképe is kielégíti: ez a piros, szaggatott alsó ág.', show: [cs('g', { mutat: ['h'] }), sor('red', '3', 'négyzetre emelve:   y² = x + 2   ⟶   az alsó ág is!')] },
      { say: 'Ezt az alsó ágat az egyenes a mínusz 1; mínusz 1 pontban metszi. Ez a hamis gyök: nem az eredeti görbén van!', show: [cs('g', { mutat: ['Q'] }), sor('red', '4', 'a hamis gyök:   x = −1   (az alsó ágon)')] },
      { say: 'Ezért mondjuk: a négyzetre emelés nem ekvivalens átalakítás. Új megoldás jöhet be, és csak az ellenőrzés szűri ki.', show: jegyzet('A négyzetre emelés <b>nem ekvivalens</b>: hamis gyök jöhet be!') },
    ] },
    // 8
    { kicker: 'A hamis gyök', title: 'A második kikötés: a jobb oldal se legyen negatív', steps: [
      { say: 'Miért pont így van? Ha A egyenlő B, akkor A négyzet egyenlő B négyzet. De visszafelé ez nem igaz!', show: sor('blue', '1', `A = B   ⟹   ${N('A')} = ${N('B')},      de   ${N('(−3)')} = ${N('3')}, pedig −3 ≠ 3`) },
      { say: 'Az A négyzet egyenlő B négyzet akkor is igaz, ha A egyenlő mínusz B. Ezek a megoldások csúsznak be hamis gyökként.', show: sor('red', '2', `${N('A')} = ${N('B')}   ⟺   A = B   <b>vagy</b>   A = −B`) },
      { say: 'Van egy másik út is: ha a gyök egyenlő egy kifejezéssel, akkor ennek a kifejezésnek sem szabad negatívnak lennie. Ez a második kikötés.',
        show: telj(kiemelt('purple', 'Két kikötés', `√(f(x)) = g(x):      f(x) ≥ 0   és   <b>g(x) ≥ 0</b>`)) },
      { say: 'A fejtörőben a jobb oldal x volt. Ha kikötjük, hogy x nem negatív, a mínusz 1 azonnal kiesik.', show: sor('green', '3', 'fejtörő:   x ≥ 0   ⟶   a −1 kiesik') },
      { say: 'Az érettségin mindkettő elfogadott: vagy a kikötéssel vetsz össze, vagy behelyettesítéssel ellenőrzöl. A legbiztosabb a behelyettesítés.', show: jegyzet('Kikötés + összevetés, <b>vagy</b> ellenőrzés behelyettesítéssel: mindkettő pontot ér.') },
    ] },
    // 9
    { kicker: 'Kidolgozott példa', title: 'Másodfokúra vezető gyökös egyenlet', steps: [
      { say: 'Most egy érettségi stílusú példa: gyök alatt x plusz 5 egyenlő x mínusz 1.', show: sor('indigo', '?', '√(x + 5) = x − 1') },
      { say: 'Kikötés: x plusz 5 nem negatív, és a jobb oldal, x mínusz 1 sem. A kettő együtt: x legalább 1.', show: KIK('x + 5 ≥ 0   és   x − 1 ≥ 0   ⟶   x ≥ 1') },
      { say: 'Négyzetre emelünk. Vigyázz, a jobb oldal egy kéttag négyzete: x négyzet mínusz 2x plusz 1. Ne hagyd le a kétszeres szorzatot!', show: [lev('√(x + 5)', 'x − 1', 'négyzetre emelés'), lev('x + 5', `${N('x')} − 2x + 1`, '− x − 5')] },
      { say: 'Mindkét oldalból kivonunk x-et és 5-öt, így a bal oldal nulla: nulla egyenlő x négyzet mínusz 3x mínusz 4.', show: lev('0', `${N('x')} − 3x − 4`, 'megoldóképlet') },
      { say: 'A megoldóképlet: 3 plusz-mínusz gyök alatt 9 plusz 16, osztva 2-vel. A gyök alatt 25 van, a gyöke 5.', show: [lev(X12, tort('3 ± √(9 + 16)', '2'), '√25 = 5'), lev(X12, tort('3 ± 5', '2'))] },
      { say: 'Plusszal 8 per 2, az 4. Mínusszal mínusz 2 per 2, az mínusz 1.', show: [lev(X1, '4'), lev(X2, '−1')] },
    ] },
    // 10
    { kicker: 'Kidolgozott példa', title: 'Másodfokúra vezető gyökös egyenlet – ellenőrzés', steps: [
      { say: 'Két számot kaptunk: a 4-et és a mínusz 1-et. Most jön az ellenőrzés, az eredeti egyenletben!', show: [sor('indigo', '?', '√(x + 5) = x − 1'), KIK('x ≥ 1')] },
      { say: 'x egyenlő 4: a bal oldalon gyök alatt 9, az 3. A jobb oldalon 4 mínusz 1, az is 3.', show: ELL('x = 4 → bal oldal: √9 = 3, jobb oldal: 3 ✓') },
      { say: 'x egyenlő mínusz 1: gyök alatt 4, az 2, de a jobb oldal mínusz 2. Hamis gyök! A kikötést sem teljesíti.', show: HAMIS('x = −1 → bal oldal: √4 = 2, jobb oldal: −2 ✗   hamis gyök') },
      { say: 'Az egyenlet egyetlen megoldása a 4.', show: valasz('x = <b>4</b>') },
    ] },
    // 11
    { kicker: 'Kidolgozott példa', title: 'Nem mindig van hamis gyök', steps: [
      { say: 'Ne hidd, hogy a két gyök közül az egyik mindig hamis! Nézd ezt: gyök alatt 6x mínusz 8 egyenlő x. A gyök egyedül áll, négyzetre emelünk.', show: lev('√(6x − 8)', 'x', 'négyzetre emelés') },
      { say: '6x mínusz 8 egyenlő x négyzet. Kivonunk 6x-et, hozzáadunk 8-at: nulla egyenlő x négyzet mínusz 6x plusz 8.', show: [lev('6x − 8', N('x'), '− 6x + 8'), lev('0', `${N('x')} − 6x + 8`, 'megoldóképlet')] },
      { say: 'A megoldóképlet: 6 plusz-mínusz gyök alatt 36 mínusz 32, osztva 2-vel. A gyök alatt 4 van, a gyöke 2.', show: [lev(X12, tort('6 ± √(36 − 32)', '2'), '√4 = 2'), lev(X12, tort('6 ± 2', '2'))] },
      { say: 'Mínusszal 4 per 2, az 2. Plusszal 8 per 2, az 4.', show: [lev(X1, '2'), lev(X2, '4')] },
      { say: 'x egyenlő 2: gyök alatt 4, az 2. Jó.', show: ELL('x = 2 → bal oldal: √4 = 2, jobb oldal: 2 ✓') },
      { say: 'x egyenlő 4: gyök alatt 16, az 4. Ez is jó!', show: ELL('x = 4 → bal oldal: √16 = 4, jobb oldal: 4 ✓') },
      { say: 'Most mindkét szám megoldás. Ezért kell mindig mindkettőt ellenőrizni: lehet, hogy egyik sem jó, lehet, hogy egy, és lehet, hogy mind a kettő.', show: valasz('x₁ = <b>2</b>,   x₂ = <b>4</b>   – mindkettő megoldás') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg a három egyenletet: gyök alatt 2x mínusz 1 egyenlő 3; gyök alatt x plusz 4 egyenlő mínusz 2; és gyök alatt x plusz 1 egyenlő x mínusz 5. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'Oldd meg a valós számok halmazán!\na)  √(2x − 1) = 3          b)  √(x + 4) = −2          c)  √(x + 1) = x − 5' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a gyök egyedül áll, négyzetre emelünk: 2x mínusz 1 egyenlő 9.', show: [lev('√(2x − 1)', '3', 'négyzetre emelés'), lev('2x − 1', '9', '+ 1')] },
      { say: 'Hozzáadunk 1-et: 2x egyenlő 10. Osztunk 2-vel: x egyenlő 5. Ellenőrzés: gyök alatt 9, az 3. Jó!', show: [lev('2x', '10', ': 2'), lev('x', '5'), ELL('√(2 · 5 − 1) = √9 = 3 ✓')] },
      { say: 'A b) részt már láttuk: a gyök nem lehet negatív, nincs megoldás.', show: sor('purple', 'b', 'a gyök értéke nem lehet −2   ⟶   nincs megoldás') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1. c)', steps: [
      { say: 'A c) részben: gyök alatt x plusz 1 egyenlő x mínusz 5. Négyzetre emelünk: x plusz 1 egyenlő x négyzet mínusz 10x plusz 25.', show: [lev('√(x + 1)', 'x − 5', 'négyzetre emelés'), lev('x + 1', `${N('x')} − 10x + 25`, '− x − 1')] },
      { say: 'Kivonunk x-et és 1-et: nulla egyenlő x négyzet mínusz 11x plusz 24.', show: lev('0', `${N('x')} − 11x + 24`, 'megoldóképlet') },
      { say: 'A megoldóképlet: 11 plusz-mínusz gyök alatt 121 mínusz 96, osztva 2-vel. A gyök alatt 25 van, a gyöke 5.', show: [lev(X12, tort('11 ± √(121 − 96)', '2'), '√25 = 5'), lev(X12, tort('11 ± 5', '2'))] },
      { say: 'Mínusszal 6 per 2, az 3. Plusszal 16 per 2, az 8.', show: [lev(X1, '3'), lev(X2, '8')] },
      { say: 'A 3 hamis gyök: gyök alatt 4, az 2, de a jobb oldal mínusz 2.', show: HAMIS('x = 3 → bal oldal: √4 = 2, jobb oldal: −2 ✗   hamis gyök') },
      { say: 'A 8 jó: gyök alatt 9, az 3, és 8 mínusz 5 is 3. A megoldás tehát a 8.', show: [ELL('x = 8 → bal oldal: √9 = 3, jobb oldal: 3 ✓'), valasz('x = <b>8</b>')] },
    ] },
    // 14
    { kicker: 'Abszolútérték', title: 'Az abszolútérték: távolság a számegyenesen', steps: [
      { say: 'Váltsunk témát! Az abszolútértékről a 3.3-as videóban már volt szó. Egy szám abszolútértéke a nullától való távolsága.', show: kiemelt('blue', 'Abszolútérték', '|x| = az x távolsága a 0-tól;      |x − a| = az <b>x és az a távolsága</b>') },
      { say: 'Ezért az abszolútérték x mínusz 1 egyenlő 4 egyenlet azt kérdezi: melyik szám van az 1-től pontosan 4 egységnyire?', show: [VONAL('n', -5, 7, [1]), sor('indigo', '?', '|x − 1| = 4:   mely számok vannak az 1-től 4 egységre?')] },
      { say: 'Az 1-től jobbra 4-et lépve az 5-höz érünk.', show: { t: 'do', id: 'n', szakasz: [{ a: 1, b: 5, za: true, zb: true, tone: 'green', szint: 1 }], tags: [{ x: 3, text: '4', szint: 1, tone: 'green' }] } },
      { say: 'Balra 4-et lépve a mínusz 3-hoz.', show: { t: 'do', id: 'n', szakasz: [{ a: -3, b: 1, za: true, zb: true, tone: 'blue', szint: 1 }], tags: [{ x: -1, text: '4', szint: 1, tone: 'blue' }] } },
      { say: 'A megoldás tehát mínusz 3 és 5. Ellenőrzés: mínusz 3 mínusz 1, az mínusz 4, abszolútértéke 4. 5 mínusz 1 az 4.', show: [valasz('x₁ = <b>−3</b>,   x₂ = <b>5</b>'), ELL('|−3 − 1| = 4 ✓,   |5 − 1| = 4 ✓')] },
    ] },
    // 15
    { kicker: 'Abszolútérték', title: 'Az |x − a| = b három esete', steps: [
      { say: 'Ha a b pozitív, mindig két megoldás van: a mínusz b, és a plusz b.', show: sor('green', '1', 'b > 0:   két megoldás,   x = a − b   és   x = a + b') },
      { say: 'Ha b nulla, csak egy: maga az a. Például abszolútérték x mínusz 6 egyenlő nulla, akkor x egyenlő 6.', show: sor('blue', '2', 'b = 0:   egy megoldás,   x = a      (|x − 6| = 0 ⟶ x = 6)') },
      { say: 'Ha b negatív, nincs megoldás, mert a távolság nem lehet negatív.', show: sor('red', '3', 'b < 0:   nincs megoldás      (|x − 2| = −4 ⟶ ∅)') },
      { say: 'Vigyázz a pluszjelre! Az abszolútérték x plusz 5 egyenlő 2 egyenletben x plusz 5 az x mínusz mínusz 5. A középpont tehát mínusz 5, nem plusz 5!', show: sor('purple', '4', '|x + 5| = |x − (−5)| = 2   ⟶   középpont: <b>−5</b>') },
      { say: 'Mínusz 5-től 2-t lépünk balra: mínusz 7. Mínusz 5-től 2-t lépünk jobbra: mínusz 3.', show: [lev(X1, '−5 − 2 = −7'), lev(X2, '−5 + 2 = −3')] },
      { say: 'A két megoldás tehát mínusz 7 és mínusz 3.', show: valasz('x₁ = <b>−7</b>,   x₂ = <b>−3</b>') },
    ] },
    // 16
    { kicker: 'Abszolútérték', title: 'Ha az abszolútérték mellett más is van', steps: [
      { say: 'Ugyanaz a recept, mint a gyöknél: előbb izolálj! Nézzük: 2-szer abszolútérték 3x mínusz 1, plusz 4 egyenlő 14. Mindkét oldalból kivonunk 4-et.', show: lev('2 · |3x − 1| + 4', '14', '− 4') },
      { say: '2-szer abszolútérték 3x mínusz 1 egyenlő 10. Osztunk 2-vel. Az abszolútérték egyedül marad: abszolútérték 3x mínusz 1 egyenlő 5.', show: [lev('2 · |3x − 1|', '10', ': 2'), lev('|3x − 1|', '5', 'két eset')] },
      { say: 'Az 5 pozitív, ezért két eset van. Az első: a belseje 5. Hozzáadunk 1-et, 3x egyenlő 6, osztunk 3-mal, x egyenlő 2.', show: [lev('3x − 1', '5', '+ 1', { uj: true }), lev('3x', '6', ': 3'), lev(X1, '2')] },
      { say: 'A második eset: a belseje mínusz 5. Hozzáadunk 1-et, 3x egyenlő mínusz 4, osztunk 3-mal, x egyenlő mínusz négyharmad.', show: [lev('3x − 1', '−5', '+ 1', { uj: true, tone: 'purple' }), lev('3x', '−4', ': 3', { tone: 'purple' }), lev(X2, '−' + tort('4', '3'), null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: x egyenlő 2-nél a belseje 5, kétszer 5 plusz 4, az 14. Mínusz négyharmadnál a belseje mínusz 5, abszolútértéke 5, ez is 14.', show: ELL('x = 2 → 2 · 5 + 4 = 14 ✓,      x = −4/3 → 2 · |−5| + 4 = 14 ✓') },
      { say: 'Ha izolálás után negatív szám áll a jobb oldalon, rögtön megállsz: nincs megoldás.', show: jegyzet('Izolálás után a jobb oldal negatív? ⟶ <b>nincs megoldás</b>.') },
    ] },
    // 17
    { kicker: 'A híd', title: 'A két téma közötti híd: √(x²) = |x|', steps: [
      { say: 'Miért van a gyök és az abszolútérték egy videóban? Mert egy azonosság összeköti őket: gyök alatt x négyzet egyenlő abszolútérték x. A 4.2-es videóban már láttad.', show: kiemelt('purple', 'Minden valós x-re', `√(${N('x')}) = |x|,      és nem egyszerűen x!`) },
      { say: 'Nézzük: gyök alatt x négyzet plusz 8x plusz 16 egyenlő 5. A gyök alatt egy teljes négyzet áll: x plusz 4 a négyzeten.', show: [lev(`√(${N('x')} + 8x + 16)`, '5', 'teljes négyzet'), lev(`√(${N('(x + 4)')})`, '5', `√(${N('a')}) = |a|`)] },
      { say: 'A gyök és a négyzet nem üti ki egyszerűen egymást: abszolútérték lesz belőlük. Abszolútérték x plusz 4 egyenlő 5.', show: lev('|x + 4|', '5', 'két eset') },
      { say: 'Az első eset: x plusz 4 egyenlő 5. Kivonunk 4-et, x egyenlő 1.', show: [lev('x + 4', '5', '− 4', { uj: true }), lev(X1, '1')] },
      { say: 'A második eset: x plusz 4 egyenlő mínusz 5. Kivonunk 4-et, x egyenlő mínusz 9.', show: [lev('x + 4', '−5', '− 4', { uj: true, tone: 'purple' }), lev(X2, '−9', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: x egyenlő 1-nél a gyök alatt 1 plusz 8 plusz 16, az 25. Mínusz 9-nél 81 mínusz 72 plusz 16, az is 25. Mindkettő jó.', show: ELL('x = 1 → √25 = 5 ✓,      x = −9 → √25 = 5 ✓') },
      { say: 'Aki csak annyit ír, hogy x plusz 4 egyenlő 5, az elveszíti a mínusz 9-et!', show: sor('red', '!', 'x + 4 = 5   ⟶   csak x = 1?   A −9 elveszett!') },
    ] },
    // 18
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: kimarad az ellenőrzés, és a hamis gyök benne marad a válaszban.', show: sor('red', '1', 'nincs ellenőrzés   ⟶   hamis gyök a válaszban') },
      { say: 'A második: negatív szám négyzetre emelése. Ha a gyök egyenlő mínusz 3, ott nem emelünk négyzetre: nincs megoldás.', show: sor('red', '2', '√(…) = −3   ⟶   nincs megoldás, nem emelünk négyzetre') },
      { say: 'A harmadik: lemarad a kétszeres szorzat, amikor egy kéttagú kifejezést emelsz négyzetre.', show: sor('red', '3', `${N('(x − 1)')} = ${N('x')} − 2x + 1,   nem ${N('x')} + 1`) },
      { say: 'A negyedik: abszolútérték egyenlő negatív szám, és valaki mégis két esetre bontja. A távolság nem lehet negatív!', show: sor('red', '4', '|x − 2| = −4   ⟶   nincs megoldás, nem bontjuk esetekre') },
      { say: 'Mindegyik ellen ugyanaz a védekezés: izolálj, nézd meg az előjelet, és a végén ellenőrizz!', show: jegyzet('Izolálj, nézd meg a jobb oldal előjelét, és a végén <b>ellenőrizz</b>!') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A gyökös egyenlet négy lépése: kikötés, izolálás, négyzetre emelés, ellenőrzés.', show: sor('blue', '1', 'kikötés ⟶ izolálás ⟶ négyzetre emelés ⟶ ellenőrzés') },
      { say: 'A négyzetre emelés nem ekvivalens: hamis gyök jöhet be. Az ellenőrzés szűri ki, és pontot is ér.', show: sor('red', '2', 'a négyzetre emelés nem ekvivalens   ⟶   hamis gyök!') },
      { say: 'Az abszolútérték x mínusz a egyenlő b: azok a számok, amelyek az a-tól b távolságra vannak.', show: sor('green', '3', '|x − a| = b   ⟶   x = a ± b   (ha b > 0)') },
      { say: 'És a híd: gyök alatt x négyzet egyenlő abszolútérték x.', show: sor('purple', '4', `√(${N('x')}) = |x|`) },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Mindig ellenőrizz! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
