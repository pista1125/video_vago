// Érettségi · 5. Algebrai kifejezések · 5.3 Algebrai törtek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/05-algebrai-kifejezesek/03-algebrai-tortek (theory.tsx)
// Párja: ../feladatmegoldas (és az emelt kiegészítő: ../emelt_tananyag). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const x2 = 'x<sup>2</sup>';
// a kikötés mindig külön, kék sorban, az egyszerűsítés előtt
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
// próba behelyettesítéssel (mindhárom altémában ugyanez a sor)
const PROBA = (html) => sor('green', '✓', 'Próba: ' + html);

// A videó eleji fejtörő: 16/64, 26/65, 12/24 – a „kihúzott” jegyeket a ceruza húzza át.
//   kulcsok: f0, f1, f2 (a három tört; az f0 rögtön látszik), h0… (áthúzás), e0… (= eredmény), m0… (✓ / ✗)
const PIROS = A.TON.red, ZOLD = A.TON.green;
function kihuz(i, x0, sz, nv, ea, eb, jo) {
  const m = 100;
  const tort1 = A.tx(x0 + 50, 82, sz[0], m) + A.tx(x0 + 112, 82, sz[1], m) + `<path d="M${x0 + 8} 152H${x0 + 154}" stroke="${A.INK}" stroke-width="6" stroke-linecap="round"/>`
    + A.tx(x0 + 50, 222, nv[0], m) + A.tx(x0 + 112, 222, nv[1], m);
  const huzas = A.huz(`M${x0 + 82} 122L${x0 + 144} 40`, PIROS, 9) + A.huz(`M${x0 + 20} 262L${x0 + 82} 180`, PIROS, 9);
  const ered = A.tx(x0 + 215, 152, '=', m) + A.tx(x0 + 292, 82, ea, m) + `<path d="M${x0 + 255} 152H${x0 + 330}" stroke="${A.INK}" stroke-width="6" stroke-linecap="round"/>` + A.tx(x0 + 292, 222, eb, m);
  return A.resz('f' + i, tort1, i > 0) + A.resz('h' + i, huzas, true) + A.resz('e' + i, ered, true)
    + A.resz('m' + i, A.tx(x0 + 410, 152, jo ? '✓' : '✗', 110, { c: jo ? ZOLD : PIROS }), true);
}
const FEJTORO = A.svg(1560, 300, kihuz(0, 20, '16', '64', '1', '4', true) + kihuz(1, 560, '26', '65', '2', '5', true) + kihuz(2, 1100, '12', '24', '1', '4', false), 1250);

module.exports = {
  id: 'erettsegi_5_3_algebrai_tortek',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Algebrai törtek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az algebrai törtekről lesz szó: olyan törtekről, amelyekben betűk is vannak.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy diák így egyszerűsítette a 16 per 64-et: kihúzta a két hatost, és egy negyed lett. Az eredmény jó! Akkor jó a módszer is?',
      show: [{ t: 'iras', text: '16/64  →  1/4', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondold végig! A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a kikötésről, az egyszerűsítésről, a szorzásról és az osztásról, végül a közös nevezőről.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kikötés', szo: 'kikötésről' },
        { html: 'Egyszerűsítés', szo: 'egyszerűsítésről' },
        { html: 'Szorzás, osztás', szo: 'szorzásról' },
        { html: 'Közös nevező', szo: 'közös nevezőről' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.3', title: 'Algebrai törtek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Önálló érettségi feladatként ritkán jön elő, de minden törtes egyenlet ezzel kezdődik.', show: kiemelt('blue', 'Eszköz', 'Önálló feladatként ritka, de <b>minden törtes egyenlet</b> ezzel kezdődik.') },
      { say: 'Az első részben értelmezési tartományt kérhetnek, vagy egy tört egyszerűsítését.', show: sor('green', '1', 'I. rész: értelmezési tartomány, egyszerűsítés') },
      { say: 'A második részben egy törtes egyenlet első lépése. 2020 májusában egy ilyen 6 pontot ért.', show: sor('purple', '2', 'II. rész: törtes egyenlet első lépése  (2020. május: 6 pont)') },
      { say: 'És a legfontosabb: a javítási útmutató külön pontot ad a kikötésre. Ha lemarad, a pont is elvész.', show: sor('red', '!', 'kikötés nélkül <b>elvész a pont</b>') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi az algebrai tört?', steps: [
      { say: 'Az algebrai tört olyan tört, amelynek a számlálójában és a nevezőjében betűs kifejezés áll. Ugyanúgy működik, mint a közönséges tört.',
        show: kiemelt('blue', 'Algebrai tört', `két betűs kifejezés hányadosa, például   ${T('x + 1', `${x2} − 4`)}`) },
      { say: 'Egy újdonság van: a nevező értéke x-től függ. Nullával pedig nem osztunk, ezért a nevező nem lehet nulla.', show: sor('red', '!', 'a nevező <b>nem lehet 0</b>   –   nullával nem osztunk') },
      { say: 'Mikor nulla ez a nevező? Oldjuk meg: x négyzet mínusz 4 egyenlő nulla. Mindkét oldalhoz hozzáadunk 4-et: x négyzet egyenlő 4. Ez kétféleképpen lehet: x egyenlő 2 vagy mínusz 2.', show: [lev(`${x2} − 4`, '0', '+ 4'), lev(x2, '4', '√'), lev('x<sub>1</sub>', '2'), lev('x<sub>2</sub>', '−2')] },
      { say: 'Ezt a két számot ki kell zárni. Ez a kikötés. Az összes többi szám az értelmezési tartomány.', show: KIK('x ≠ 2   és   x ≠ −2') },
      { say: 'A számláló viszont nyugodtan lehet nulla. Mínusz 1-nél a tört értéke egyszerűen nulla. Ha pedig a nevező x négyzet plusz 1, az sosem nulla, ott nincs mit kizárni.',
        show: sor('amber', '💡', `a számláló lehet 0;   ${T('1', `${x2} + 1`)}:  nincs kikötés, mert ${x2} + 1 > 0`) },
    ] },
    // 4
    { kicker: 'Kikötés', title: 'A kikötés a kiinduló alakból jön', steps: [
      { say: 'Egyszerűsítsük ezt a törtet: x négyzet mínusz 4, per x mínusz 2.', show: sor('indigo', '?', `${T(`${x2} − 4`, 'x − 2')}   egyszerűsítése`) },
      { say: 'Mielőtt bármit csinálnánk, jön a kikötés. A nevező x mínusz 2, ez x egyenlő 2-nél nulla.', show: KIK('x − 2 ≠ 0   ⟶   x ≠ 2') },
      { say: 'A számláló két négyzet különbsége: x mínusz 2, szorozva x plusz 2-vel. Az x mínusz 2 felül és alul is ott van, egyszerűsítünk vele. Marad x plusz 2.',
        show: sor('green', '1', `${T(`${x2} − 4`, 'x − 2')} = ${T('<s>(x − 2)</s>(x + 2)', '<s>x − 2</s>')} = x + 2`) },
      { say: 'De vigyázz! Az x plusz 2-be a 2 behelyettesíthető, és 4 jön ki. Az eredeti törtbe viszont nem: ott nulla per nulla lenne. A két kifejezés csak akkor egyenlő, ha x nem 2.',
        show: sor('red', '!', `x = 2:   az eredeti tört   ${T('0', '0')}   –   nincs értelmezve,   x + 2 = 4`) },
      { say: 'Ezért a kikötés a végeredmény mellett is ott marad. Mindig a kiinduló alakból írd fel, ne a végsőből!', show: valasz(`${T(`${x2} − 4`, 'x − 2')} = x + 2,   ha  <b>x ≠ 2</b>`) },
    ] },
    // 5
    { kicker: 'Egyszerűsítés', title: 'Csak szorzattal egyszerűsíts!', steps: [
      { say: 'Ez a téma leggyakoribb hibája. Valaki a 3-ast felül és alul is kihúzza, és azt mondja, x plusz 3 per 3 egyenlő x. Ez hibás!',
        show: sor('red', '✗', `${T('x + <s>3</s>', '<s>3</s>')} = x   –   hibás!`) },
      { say: 'Egy próba azonnal lebuktatja. x egyenlő 3-nál a régi alak 6 per 3, az 2. Az új alak 3. Nem egyezik.', show: sor('red', '✗', 'Próba: x = 3 → régi alak: 2, új alak: 3') },
      { say: 'Egyszerűsíteni azt jelenti, hogy felül és alul ugyanazzal a számmal osztunk. Ez csak akkor megy, ha az mindkét helyen szorzótényező. Itt a 3 nem tényezője az x plusz 3-nak, csak az egyik tagja.',
        show: kiemelt('purple', 'Egyszerűsítés', `${T('A · C', 'B · C')} = ${T('A', 'B')}   –   csak <b>szorzótényezővel</b>, taggal soha!`) },
      { say: 'Így viszont jó: 3x plusz 6-ból kiemeljük a 3-at. Most már a 3 szorzótényező felül is, egyszerűsíthetünk. x plusz 2 marad.',
        show: sor('green', '✓', `${T('3x + 6', '3')} = ${T('<s>3</s>(x + 2)', '<s>3</s>')} = x + 2`) },
      { say: 'Itt egy gyors teszt. Kérdezd meg magadtól: felül és alul is szorzás a legkülső művelet? Ha zárójelen kívül plusz vagy mínusz áll, még nem egyszerűsíthetsz. Előbb szorzattá kell alakítani.',
        show: jegyzet('„Húzd ki a fejedben” teszt: van zárójelen kívül + vagy −? Előbb szorzattá alakíts!') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! A diák a 16 per 64-ből kihúzta a két hatost.', show: telj(A.abra('k', FEJTORO, 'tizenhat per hatvannégy, huszonhat per hatvanöt és tizenkettő per huszonnégy, a jegyeket áthúzva')) },
      { say: 'Maradt egy per négy. És tényleg: a 16 per 64 éppen egy negyed. Az eredmény jó.', show: { t: 'do', id: 'k', mutat: ['h0', 'e0+m0'] } },
      { say: 'Próbáljuk ki a 26 per 65-tel! Kihúzzuk a hatosokat, marad kettő per öt. Ez is jó! Ez már gyanús szerencse.', show: { t: 'do', id: 'k', mutat: ['f1', 'h1', 'e1+m1'] } },
      { say: 'És a 12 per 24? Kihúzzuk a ketteseket, marad egy per négy. Csakhogy a 12 per 24 az egy fél! Ez rossz.',
        show: [{ t: 'do', id: 'k', mutat: ['f2', 'h2', 'e2+m2'] }, sor('red', '✗', `${T('12', '24')} ≠ ${T('1', '4')},   hanem   ${T('1', '2')}`)] },
      { say: 'A helyes út: a 64 az 4-szer 16. A 16 szorzótényező felül is, alul is, ezzel egyszerűsítünk. A jegyek kihúzása nem osztás.',
        show: sor('green', '1', `${T('16', '64')} = ${T('1 · <s>16</s>', '4 · <s>16</s>')} = ${T('1', '4')}`) },
      { say: 'Tehát a válasz: nem, a módszer rossz, csak kétszer szerencsés volt. Csak szorzótényezővel szabad egyszerűsíteni. Ugyanez igaz a betűkre is!', show: valasz('A módszer <b>rossz</b>: csak szorzótényezővel szabad egyszerűsíteni.') },
    ] },
    // 7
    { kicker: 'Egyszerűsítés', title: 'Az egyszerűsítés receptje', steps: [
      { say: 'Minden egyszerűsítés ugyanabból a három lépésből áll. Nézzük ezen a törten: x négyzet mínusz 9, per x négyzet plusz 3x.', show: sor('indigo', '?', `${T(`${x2} − 9`, `${x2} + 3x`)}   egyszerűsítése`) },
      { say: 'Első lépés a kikötés. A nevezőből kiemelünk x-et: x szorozva x plusz 3-mal. Ez nulla, ha x nulla, vagy ha x mínusz 3.', show: KIK(`${x2} + 3x = x(x + 3) ≠ 0   ⟶   x ≠ 0,   x ≠ −3`, '1') },
      { say: 'Második lépés: szorzattá alakítunk felül és alul is. A számláló két négyzet különbsége.', show: sor('green', '2', `szorzattá alakítás:   ${T('(x − 3)(x + 3)', 'x(x + 3)')}`) },
      { say: 'Harmadik lépés: egyszerűsítünk a közös tényezővel, az x plusz 3-mal. Marad x mínusz 3 per x.', show: sor('purple', '3', `egyszerűsítés:   ${T('(x − 3)<s>(x + 3)</s>', 'x<s>(x + 3)</s>')} = ${T('x − 3', 'x')}`) },
      { say: 'Végül a próba. x egyenlő 2-nél a régi alak mínusz 5 per 10, vagyis mínusz 0,5. Az új alak mínusz 1 per 2, az is mínusz 0,5. Egyezik!', show: PROBA('x = 2 → régi alak: −0,5, új alak: −0,5 ✓') },
    ] },
    // 8
    { kicker: 'Egyszerűsítés', title: 'Ellentett tényezők', steps: [
      { say: 'Gyakran felül x mínusz 2 áll, alul 2 mínusz x. Ezek nem egyenlők, hanem egymás ellentettjei: ha kiemelsz egy mínusz egyet, az egyikből a másik lesz.', show: sor('blue', '1', '2 − x = −(x − 2)') },
      { say: 'Ezért a hányadosuk mínusz 1, persze csak ha x nem 2.', show: sor('green', '2', `${T('2 − x', 'x − 2')} = ${T('−<s>(x − 2)</s>', '<s>x − 2</s>')} = −1      (x ≠ 2)`) },
      { say: 'Nézzük ezt: 3x mínusz 6, per 4 mínusz x négyzet. Előbb a kikötés: a nevező nulla, ha x egyenlő 2 vagy mínusz 2.', show: KIK(`4 − ${x2} ≠ 0   ⟶   x ≠ 2,   x ≠ −2`) },
      { say: 'A számlálóból kiemeljük a 3-at. A nevezőből egy mínusz egyet: mínusz x négyzet mínusz 4, vagyis mínusz x mínusz 2, szorozva x plusz 2-vel. Egyszerűsítünk az x mínusz 2-vel, és mínusz 3 per x plusz 2 marad.',
        show: sor('purple', '3', `${T('3x − 6', `4 − ${x2}`)} = ${T('3<s>(x − 2)</s>', '−<s>(x − 2)</s>(x + 2)')} = ${T('−3', 'x + 2')}`) },
      { say: 'Próba: x egyenlő 0-nál a régi alak mínusz 6 per 4, vagyis mínusz 1,5. Az új alak mínusz 3 per 2, ugyanannyi. A mínusz jelet csak egy helyre tedd: a tört elé, a számlálóba vagy a nevezőbe!',
        show: PROBA('x = 0 → régi alak: −1,5, új alak: −1,5 ✓') },
    ] },
    // 9
    { kicker: 'Műveletek', title: 'Szorzás', steps: [
      { say: 'Algebrai törteket ugyanúgy szorzunk, mint a közönségeseket: számlálót a számlálóval, nevezőt a nevezővel. Itt van egy példa.', show: sor('indigo', '?', `${T(`${x2} − 1`, '3x')} · ${T(`6${x2}`, 'x + 1')}`) },
      { say: 'Kikötés: a két nevező 3x és x plusz 1. Tehát x nem lehet 0 és mínusz 1.', show: KIK('x ≠ 0   és   x ≠ −1') },
      { say: 'Ne szorozz be semmit! Előbb bonts tényezőkre: x négyzet mínusz 1 az x mínusz 1, szorozva x plusz 1-gyel.', show: sor('green', '1', `= ${T('(x − 1)(x + 1)', '3x')} · ${T(`6${x2}`, 'x + 1')}`) },
      { say: 'Írjuk egy törtvonalra, és egyszerűsítsünk! Az x plusz 1 kiesik, a 6x négyzet per 3x pedig 2x. Marad 2x, szorozva x mínusz 1-gyel.',
        show: sor('purple', '2', `= ${T(`(x − 1)<s>(x + 1)</s> · 6${x2}`, '3x<s>(x + 1)</s>')} = 2x(x − 1)`) },
      { say: 'Próba: x egyenlő 2-nél a régi alak 3 per 6, szorozva 24 per 3-mal, ez 4. Az új alak 2-szer 2-szer 1, az is 4.', show: PROBA('x = 2 → régi alak: 4, új alak: 4 ✓') },
    ] },
    // 10
    { kicker: 'Műveletek', title: 'Osztás', steps: [
      { say: 'Törttel úgy osztunk, hogy a reciprokával szorzunk: a második törtet megfordítjuk.', show: kiemelt('blue', 'Osztás', `${T('A', 'B')} : ${T('C', 'D')} = ${T('A', 'B')} · ${T('D', 'C')}`) },
      { say: 'Itt a példa: x plusz 2 per x, osztva x négyzet mínusz 4 per x négyzettel.', show: sor('indigo', '?', `${T('x + 2', 'x')} : ${T(`${x2} − 4`, x2)}`) },
      { say: 'A kikötés itt csapda! A nevezők miatt x nem lehet 0. De a második tört számlálója is nevező lesz, amikor megfordítjuk. Ezért x négyzet mínusz 4 sem lehet nulla: x nem lehet 2 és mínusz 2.',
        show: KIK(`x ≠ 0;   ${x2} − 4 ≠ 0  ⟶  x ≠ 2,  x ≠ −2`) },
      { say: 'Megfordítjuk, és szorzunk. Az x plusz 2 és egy x kiesik, marad x per x mínusz 2.', show: sor('green', '1', `= ${T('<s>x + 2</s>', '<s>x</s>')} · ${T('x · <s>x</s>', '(x − 2)<s>(x + 2)</s>')} = ${T('x', 'x − 2')}`) },
      { say: 'Próba: x egyenlő 4-nél a régi alak 6 per 4, osztva 12 per 16-tal, ez 2. Az új alak 4 per 2, az is 2.', show: PROBA('x = 4 → régi alak: 2, új alak: 2 ✓') },
    ] },
    // 11
    { kicker: 'Műveletek', title: 'Összeadás: közös nevező', steps: [
      { say: 'Összeadni csak közös nevezőn lehet. Adjuk össze: 1 per x, plusz 2 per x plusz 1.', show: sor('indigo', '?', `${T('1', 'x')} + ${T('2', 'x + 1')}`) },
      { say: 'Kikötés: x nem lehet 0 és mínusz 1.', show: KIK('x ≠ 0   és   x ≠ −1') },
      { say: 'A közös nevező olyan, mint a számoknál a legkisebb közös többszörös: minden tényező benne van, ami bármelyik nevezőben előfordul. Itt x, szorozva x plusz 1-gyel.', show: sor('blue', '1', 'közös nevező:   x(x + 1)') },
      { say: 'Bővítünk: az első törtet x plusz 1-gyel, a másodikat x-szel. Aztán összeadjuk a számlálókat: x plusz 1 plusz 2x, az 3x plusz 1.',
        show: sor('green', '2', `= ${T('x + 1', 'x(x + 1)')} + ${T('2x', 'x(x + 1)')} = ${T('3x + 1', 'x(x + 1)')}`) },
      { say: 'A nevezőt hagyd szorzat alakban! Így rögtön látod, lehet-e még egyszerűsíteni. Itt nem lehet.', show: jegyzet('A nevezőt hagyd szorzat alakban: így látod, lehet-e még egyszerűsíteni!') },
    ] },
    // 12
    { kicker: 'Műveletek', title: 'Kivonás: zárójel!', steps: [
      { say: 'Kivonásnál egy csapda van. Nézzük: x plusz 4 per x mínusz 2, mínusz x plusz 2 per x.', show: sor('indigo', '?', `${T('x + 4', 'x − 2')} − ${T('x + 2', 'x')}`) },
      { say: 'Kikötés: x nem lehet 2 és 0.', show: KIK('x ≠ 2   és   x ≠ 0') },
      { say: 'Közös nevezőre hozunk. A mínusz jel a második tört egész számlálójára vonatkozik, ezért azt zárójelbe tesszük!',
        show: sor('blue', '1', `= ${T('x(x + 4) − [(x + 2)(x − 2)]', 'x(x − 2)')}`) },
      { say: 'Felbontjuk: x négyzet plusz 4x, mínusz x négyzet, plusz 4. Ez 4x plusz 4, vagyis 4-szer x plusz 1.',
        show: sor('green', '2', `= ${T(`${x2} + 4x − ${x2} + 4`, 'x(x − 2)')} = ${T('4(x + 1)', 'x(x − 2)')}`) },
      { say: 'Aki elhagyja a zárójelet, az a végén mínusz 4-et ír plusz 4 helyett, és 4x mínusz 4 jön ki. Próba: x egyenlő 3-nál a régi alak és az új alak is 16 per 3.',
        show: [sor('red', '✗', `zárójel nélkül:   ${x2} + 4x − ${x2} <b>− 4</b>   –   hibás`), PROBA(`x = 3 → régi alak: ${T('16', '3')}, új alak: ${T('16', '3')} ✓`)] },
    ] },
    // 13
    { kicker: 'Ellenőrzés', title: 'Gyors ellenőrzés: próba', steps: [
      { say: 'Minden átalakítást ellenőrizhetsz egy próbaszámmal. Ugyanazt a számot írd a régi és az új alakba is. Ha nem egyezik, biztosan hibáztál.',
        show: kiemelt('green', 'Próba behelyettesítéssel', 'Ugyanaz a szám a régi és az új alakba: ha nem egyezik, <b>biztosan</b> hiba van.') },
      { say: 'Válassz kényelmes számot, például 2-t, 3-at vagy 5-öt. A 0, az 1 és a mínusz 1 megtévesztő lehet. És olyan szám nem jó, amit kikötöttél!', show: sor('blue', '1', 'jó próbaszám: 2, 3, 5   –   a 0, 1, −1 és a kikötött szám nem') },
      { say: 'Nézzük, hogyan buktat le egy hibát! Valaki az 1 per x plusz 2 per x plusz 1-et úgy adta össze, hogy összeadta a számlálókat és a nevezőket is. 3 per 2x plusz 1 jött ki.',
        show: sor('indigo', '?', `${T('1', 'x')} + ${T('2', 'x + 1')} = ${T('3', '2x + 1')}  ?`) },
      { say: 'Próba x egyenlő 2-vel: a régi alak egy fél meg kétharmad, az hét hatod. Az új alak három ötöd. Nem egyezik, tehát hibás!', show: sor('red', '✗', `Próba: x = 2 → régi alak: ${T('7', '6')}, új alak: ${T('3', '5')}`) },
      { say: 'A helyes eredmény, 3x plusz 1 per x szorozva x plusz 1-gyel, x egyenlő 2-nél 7 per 6. Egyezik. Fél perc, és biztos lehetsz a dolgodban.', show: PROBA(`x = 2 → régi alak: ${T('7', '6')}, új alak: ${T('7', '6')} ✓`) },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: a kikötést a végső alakból írják fel. Az x plusz 2-ből nem derül ki, hogy x nem lehet 2.', show: sor('red', '1', 'kikötés a <b>végső</b> alakból   –   mindig a kiinduló alakból!') },
      { say: 'A második: egyszerűsítés egy összeg tagjával. Csak szorzótényezővel szabad.', show: sor('red', '2', `${T('x + 3', '3')} ≠ x   –   csak szorzótényezővel egyszerűsíts!`) },
      { say: 'A harmadik: kivonásnál elmarad a zárójel, és a második számlálónak csak az első tagja vált előjelet.', show: sor('red', '3', 'kivonásnál elmarad a <b>zárójel</b>') },
      { say: 'A negyedik: x négyzet mínusz 4 nem egyenlő nullával, és csak az x nem 2 kerül le. A mínusz 2 is gyök!', show: sor('red', '4', `${x2} − 4 ≠ 0   ⟶   x ≠ 2   <b>és</b>   x ≠ −2`) },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egyszerűsítsd az x négyzet mínusz 1, per x négyzet plusz x törtet! Aztán végezd el a kivonást: 2 per x mínusz 1, mínusz 1 per x. A kikötést se felejtsd! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        pause: 5, show: [telj(feladat(0, 1, null, null, `a)   ${T(`${x2} − 1`, `${x2} + x`)} = ?            b)   ${T('2', 'x − 1')} − ${T('1', 'x')} = ?\nMindkettőnél add meg a kikötést is!`)), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Az a) rész. Kikötés: x négyzet plusz x az x szorozva x plusz 1-gyel, tehát x nem lehet 0 és mínusz 1.', show: KIK('a)   x(x + 1) ≠ 0   ⟶   x ≠ 0,   x ≠ −1') },
      { say: 'Szorzattá alakítunk, és egyszerűsítünk az x plusz 1-gyel. Marad x mínusz 1 per x.', show: sor('green', 'a', `${T(`${x2} − 1`, `${x2} + x`)} = ${T('(x − 1)<s>(x + 1)</s>', 'x<s>(x + 1)</s>')} = ${T('x − 1', 'x')}`) },
      { say: 'A b) rész. Kikötés: x nem lehet 1 és 0.', show: KIK('b)   x ≠ 1,   x ≠ 0') },
      { say: 'A közös nevező x szorozva x mínusz 1-gyel. A számláló 2x mínusz, zárójelben x mínusz 1. Ez x plusz 1.', show: sor('purple', 'b', `${T('2x − (x − 1)', 'x(x − 1)')} = ${T('x + 1', 'x(x − 1)')}`) },
      { say: 'Próbáld ki a próbát is, például x egyenlő 2-vel! Az a) részben egy fél jön ki mindkét alakban, a b) részben három ketted.', show: PROBA(`x = 2 → a) ${T('1', '2')} és ${T('1', '2')} ✓      b) ${T('3', '2')} és ${T('3', '2')} ✓`) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A nevező nem lehet nulla. A kikötést mindig a kiinduló alakból írd fel, még az egyszerűsítés előtt.', show: sor('blue', '1', 'kikötés: a nevező ≠ 0   –   a kiinduló alakból, egyszerűsítés előtt') },
      { say: 'Egyszerűsíteni csak szorzótényezővel szabad. Ezért előbb mindig szorzattá alakítunk.', show: sor('green', '2', 'kikötés  ⟶  szorzattá alakítás  ⟶  egyszerűsítés') },
      { say: 'Osztásnál a reciprokkal szorzunk, és az osztó számlálója is kikötést ad.', show: sor('purple', '3', 'osztás: a reciprokkal szorzunk   –   új kikötés!') },
      { say: 'Összeadásnál közös nevező kell, kivonásnál pedig zárójel a második számláló köré.', show: sor('amber', '4', 'közös nevező;   kivonásnál zárójel!') },
      { say: 'És a végén mindig jöhet a próba. A következő videóban feladatokon gyakoroljuk, és egy igazi érettségi feladat is lesz. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
