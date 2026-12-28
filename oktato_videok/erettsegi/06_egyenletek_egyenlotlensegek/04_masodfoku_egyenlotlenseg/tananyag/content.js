// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.4 Másodfokú egyenlőtlenségek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/04-masodfoku-egyenlotlenseg (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
// A parabolavázlatok saját svg-k: ../abrak64.js (parabola). A megoldóképletet a 6.3 tanítja, itt csak használjuk.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { parabola } = require('../abrak64');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>', X12 = 'x<sub>1,2</sub>', NAGY = { jel: '&gt;' }, KIS = { jel: '&lt;' }, NE = { jel: '≥' }, KE = { jel: '≤' };
// a másodfokú kifejezés gyökei három sorban: GYOKOK('x² − 5x + 6', 'összeg: 5,   szorzat: 6', 2, 3); o.v: az ismeretlen betűje
const GYOKOK = (kif, muv, a, b, { v = 'x', uj = true, ...o } = {}) => [lev(kif, '0', muv, { uj, ...o }), lev(v + '<sub>1</sub>', a, null, o), lev(v + '<sub>2</sub>', b, null, o)];
const OSSZ = (o, sz) => `összeg: ${o},   szorzat: ${sz}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 230, koz: 80, big, ...o });
const PAR = (id, o, leiras) => ({ ...A.abra(id, parabola({ sz: 620, ...o }), leiras), bal: true, w: 640 });

module.exports = {
  id: 'erettsegi_6_4_masodfoku_egyenlotlenseg',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlőtlenségek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a másodfokú egyenlőtlenségekről lesz szó, és egy parabolarajz lesz a fő fegyverünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Feldobunk egy labdát, a magassága t másodperc múlva 20t mínusz 5t négyzet méter. Mikor van 15 méternél magasabban?',
      show: [{ t: 'emoji', e: '🏐', at: 0.15 }, { t: 'iras', text: 'h(t) = 20t − 5t²', at: 0.4 }, { t: 'iras', text: 'h(t) > 15 ?', at: 0.75 }] },
    { say: 'Gondolkozz rajta! A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a parabolamódszer négy lépése, a megoldás intervallummal, a negatív főegyüttható, és a két különleges eset, amikor nincs két gyök.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A parabolamódszer', szo: 'parabolamódszer' },
        { html: 'Megoldás intervallummal', szo: 'intervallummal' },
        { html: 'Negatív főegyüttható', szo: 'negatív' },
        { html: 'Különleges esetek', szo: 'különleges' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.4', title: 'Másodfokú egyenlőtlenségek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A másodfokú egyenlőtlenség ritkán önálló nagy feladat, de sok helyen előbukkan.', show: kiemelt('blue', 'Kis feladat, sok helyen', 'Önállóan 2–4 pont, de sok II. részes feladat kulcslépése.') },
      { say: 'Az első részben például így: oldd meg az egyenlőtlenséget, vagy add meg, hány egész szám megoldása van.', show: sor('green', '1', `I. rész: „Oldja meg: ${N('x')} − 5x + 6 &lt; 0”, „Hány egész megoldása van?”`) },
      { say: 'A második részben egy függvény értelmezési tartományánál: mikor nem negatív a gyök alatt álló kifejezés?', show: sor('purple', '2', `értelmezési tartomány:   √(${N('x')} − 9)   ⟶   ${N('x')} − 9 ≥ 0`) },
      { say: 'És szöveges feladatokban: mikor van a labda egy adott magasság fölött, mikor nyereséges egy vállalkozás.', show: sor('indigo', '3', 'szöveges feladat: magasság, nyereség, terület') },
      { say: 'A hivatalos útmutató szerint a legbiztosabb eszköz a parabola vázlata. Ezt tanuljuk meg ma.', show: jegyzet('A legbiztosabb módszer: <b>vázold a parabolát!</b>') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Miért nem elég „kifejezni” x-et?', steps: [
      { say: 'Nézd ezt: x négyzet kisebb, mint 9. Sokan rávágják: gyököt vonok, és x kisebb, mint 3.', show: [lev(N('x'), '9', '√', { ...KIS, tone: 'red' }), lev('x', '3', 'biztos ez?', { ...KIS, tone: 'red' })] },
      { say: 'Próbáljuk ki a mínusz 5-öt! Az kisebb, mint 3. De mínusz 5 a négyzeten 25, és a 25 nem kisebb, mint 9. Ez a „megoldás” tehát rossz.', show: sor('red', '✗', `x = −5:   −5 &lt; 3, de ${N('(−5)')} = 25, és 25 &lt; 9 hamis!`) },
      { say: 'A negatív számok négyzete is lehet nagy. A helyes megoldás: x mínusz 3 és 3 között van.', show: sor('green', '✓', 'helyesen:   −3 &lt; x &lt; 3') },
      { say: 'Ezért kell egy biztos módszer. Először nézzük, mit nevezünk másodfokú egyenlőtlenségnek: a x négyzet plusz b x plusz c, és vele szemben a nulla, valamelyik relációjellel. Az a nem lehet nulla.',
        show: kiemelt('blue', 'Másodfokú egyenlőtlenség', `a${N('x')} + bx + c  &gt; 0   (vagy  ≥ 0,  &lt; 0,  ≤ 0),      a ≠ 0`) },
      { say: 'Ilyen alakra rendezhető minden ilyen feladat. A trükk az, hogy a bal oldal egy másodfokú függvény, és annak a képe egy parabola.', show: sor('purple', '💡', `f(x) = a${N('x')} + bx + c   képe:   <b>parabola</b>`) },
    ] },
    // 4
    { kicker: 'A módszer alapja', title: 'A parabola megmutatja az előjelet', steps: [
      { say: 'Nézzük az x négyzet mínusz x mínusz 6 függvényt! A képe egy felfelé nyíló parabola.',
      show: [PAR('p', { f: (x) => x * x - x - 6, from: -4, to: 5, lo: -7.5, hi: 12, gyok: [-2, 3] }, 'az x négyzet mínusz x mínusz 6 parabolája, gyökei mínusz 2 és 3'),
      cs('p', { mutat: ['p'] }), sor('blue', '•', `f(x) = ${N('x')} − x − 6`)] },
      { say: 'Hol metszi az x tengelyt? Ott, ahol a függvény értéke nulla. Ez egy másodfokú egyenlet: két szám kell, amelyek összege 1, szorzata mínusz 6. A gyökök a mínusz 2 és a 3.', show: [cs('p', { mutat: ['gy'] }), ...GYOKOK(`${N('x')} − x − 6`, OSSZ(1, '−6'), '−2', '3', { uj: false })] },
      { say: 'Ahol a parabola az x tengely fölött halad, ott a függvény értéke pozitív. Ez a két szélső rész.', show: [cs('p', { mutat: ['pos', 'jp'] }), sor('green', '+', 'a tengely <b>fölött</b>:   f(x) &gt; 0')] },
      { say: 'Ahol alatta halad, ott negatív. Ez a két gyök közötti rész.', show: [cs('p', { mutat: ['neg', 'jn'] }), sor('red', '−', 'a tengely <b>alatt</b>:   f(x) &lt; 0')] },
      { say: 'Tehát az egyenlőtlenség megoldását egyszerűen leolvassuk a rajzról. Nem kell pontos rajz: elég a gyököket és a nyílás irányát jól megjelölni.', show: jegyzet('Elég egy <b>vázlat</b>: a gyökök és a nyílásirány.') },
    ] },
    // 5
    { kicker: 'A módszer', title: 'A parabolamódszer 4 lépése', steps: [
      { say: 'Íme a parabolamódszer négy lépése. Első: rendezd nullára az egyenlőtlenséget! Mindent egy oldalra, a másik oldalon nulla maradjon.', show: sor('blue', '1', `<b>Nullára rendezés:</b>   a${N('x')} + bx + c  ?  0`) },
      { say: 'Második: keresd meg a gyököket. Ez egy másodfokú egyenlet: megoldóképlettel vagy szorzattá alakítással megy.', show: sor('blue', '2', `<b>Gyökök:</b>   a${N('x')} + bx + c = 0   (megoldóképlet, szorzattá alakítás)`) },
      { say: 'Harmadik: nézd meg az a előjelét! Ha pozitív, a parabola felfelé nyílik, ha negatív, lefelé. Vázold fel!', show: sor('purple', '3', '<b>Nyílásirány:</b>   a &gt; 0  ⟶  ∪ felfelé,      a &lt; 0  ⟶  ∩ lefelé') },
      { say: 'Negyedik: olvasd le a megoldást! A nagyobb jelnél a tengely fölötti, a kisebb jelnél a tengely alatti részt keresed. Ha egyenlőség is megengedett, a gyökök is beletartoznak.',
        show: sor('green', '4', '<b>Leolvasás:</b>   &gt; 0: fölötte,   &lt; 0: alatta;      ≥, ≤: a gyökök is benne vannak') },
      { say: 'A végén egy próba: helyettesíts be egy kényelmes számot, például a nullát. Ha igaz rá az eredeti egyenlőtlenség, akkor a nullát tartalmazó rész a jó.',
        show: kiemelt('amber', 'Próba egy számmal', 'Helyettesíts be egy kényelmes számot (pl. x = 0) az <b>eredeti</b> egyenlőtlenségbe!') },
    ] },
    // 6
    { kicker: 'Két gyök', title: '1. példa: x² − 2x − 8 ≤ 0', steps: [
      { say: 'Oldjuk meg: x négyzet mínusz 2x mínusz 8 kisebb vagy egyenlő nulla! Ez már nullára van rendezve.',
      show: [PAR('q', { f: (x) => x * x - 2 * x - 8, from: -3.5, to: 5.5, lo: -10, hi: 9, gyok: [-2, 4] }, 'az x négyzet mínusz 2x mínusz 8 parabolája, gyökei mínusz 2 és 4'),
      sor('blue', '•', `${N('x')} − 2x − 8 ≤ 0`)] },
      { say: 'Előbb az egyenlet: x négyzet mínusz 2x mínusz 8 egyenlő nulla. Megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 32, osztva 2-vel. A gyök alatt 36, a gyöke 6.',
      show: [lev(`${N('x')} − 2x − 8`, '0'), lev(X12, tort('2 ± √(4 + 32)', '2')), lev(X12, tort('2 ± 6', '2'))] },
      { say: 'A két gyök: 2 mínusz 6 per 2, az mínusz 2, és 2 plusz 6 per 2, az 4.', show: [cs('q', { mutat: ['gy'] }), lev(X1, '−2'), lev(X2, '4')] },
    ] },
    // 7
    { kicker: 'Két gyök', title: '1. példa: a megoldás leolvasása', steps: [
      { say: 'Megvannak a gyökök: mínusz 2 és 4. Az a egyenlő 1, pozitív, tehát a parabola felfelé nyílik.',
      show: [PAR('q2', { f: (x) => x * x - 2 * x - 8, from: -3.5, to: 5.5, lo: -10, hi: 9, gyok: [-2, 4] }, 'az x négyzet mínusz 2x mínusz 8 parabolája, gyökei mínusz 2 és 4'),
      cs('q2', { mutat: ['gy', 'p'] }), sor('purple', '•', 'a = 1 &gt; 0:   felfelé nyílik')] },
      { say: 'Kisebb vagy egyenlő nullát keresünk, vagyis ahol a parabola a tengely alatt van, vagy éppen rajta. Ez a két gyök közötti rész, a gyökökkel együtt.',
      show: [cs('q2', { mutat: ['neg', 'jn'] }), eredmeny('−2 ≤ x ≤ 4')] },
      { say: 'Próba: x egyenlő nulla esetén mínusz 8 kisebb vagy egyenlő nulla, ez igaz, és a nulla tényleg benne van. Az 5 esetén 7 jön ki, az nem kisebb a nullánál, és az 5 nincs is benne.',
        show: ELL('x = 0 → −8 ≤ 0 ✓      x = 5 → 7 ≤ 0 ✗') },
      { say: 'Ha a jel nagyobb lenne, a gyökökön kívüli rész lenne a megoldás: x kisebb, mint mínusz 2, vagy nagyobb, mint 4.', show: sor('green', '&gt;', `${N('x')} − 2x − 8 &gt; 0   ⟶   x &lt; −2   <b>vagy</b>   x &gt; 4`) },
    ] },
    // 8
    { kicker: 'Megoldáshalmaz', title: 'Intervallummal és számegyenesen', steps: [
      { say: 'A megoldást intervallummal is meg kell tudnod adni. Az első: mínusz 2-től 4-ig, mindkét végén zárt, mert a gyökök is megoldások. A számegyenesen teli karika jelzi.',
        show: [VONAL('n', -5, 7, [-2, 4]), { t: 'do', id: 'n', szakasz: [{ a: -2, b: 4, za: true, zb: true, tone: 'blue', szint: 1, nev: '≤ 0' }], delay: 1.5 }] },
      { say: 'A nagyobb jelnél két félegyenes jön ki, üres karikákkal, mert a gyökök itt nem megoldások.',
        show: { t: 'do', id: 'n', szakasz: [{ a: null, b: -2, zb: false, tone: 'green', szint: 2, nev: '&gt; 0' }, { a: 4, b: null, za: false, tone: 'green', szint: 2 }] } },
      { say: 'Intervallummal: a zárt intervallum mínusz 2-től 4-ig. A másik két intervallum uniója. A végtelen felől a zárójel mindig nyitott.',
        show: valasz('≤ 0:   [−2; 4]          &gt; 0:   ]−∞; −2[ ∪ ]4; +∞[') },
      { say: 'Vigyázz: szóban vagy-ot mondunk, nem és-t! Nincs olyan szám, amely egyszerre kisebb mínusz 2-nél és nagyobb 4-nél.', show: jegyzet('x &lt; −2 <b>vagy</b> x &gt; 4 – nem „és”! Az unió jele: ∪') },
      { say: 'És az intervallumban mindig a kisebb szám áll balra.', show: sor('purple', '!', 'a kisebb végpont balra:   [−5; −1], nem [−1; −5]') },
    ] },
    // 9
    { kicker: 'Negatív főegyüttható', title: 'Ha a parabola lefelé nyílik', steps: [
      { say: 'Most egy negatív főegyütthatós példa: mínusz x négyzet plusz x plusz 6 nagyobb vagy egyenlő nulla.', show: sor('blue', '❓', `−${N('x')} + x + 6 ≥ 0`) },
      { say: 'Az első út: megszorzom mindkét oldalt mínusz 1-gyel. De akkor a relációjel megfordul! Ezt kapom: x négyzet mínusz x mínusz 6 kisebb vagy egyenlő nulla.', show: [lev(`−${N('x')} + x + 6`, '0', '· (−1),  a jel fordul', { ...NE, tone: 'red' }), lev(`${N('x')} − x − 6`, '0', null, { ...KE, tone: 'red' })] },
      { say: 'A gyökök összege 1, a szorzata mínusz 6: ez a mínusz 2 és a 3. A parabola felfelé nyílik, a nem pozitív rész a gyökök között van.', show: [...GYOKOK(`${N('x')} − x − 6`, OSSZ(1, '−6'), '−2', '3'), sor('blue', 'A', '1. út: a gyökök között:   −2 ≤ x ≤ 3')] },
    ] },
    // 10
    { kicker: 'Negatív főegyüttható', title: 'A második út: lefelé nyíló parabola', steps: [
      { say: 'A második út: nem szorzok, hanem lefelé nyíló parabolát rajzolok. Ennek a gyökök között van a pozitív része.',
      show: [PAR('r', { f: (x) => -x * x + x + 6, from: -3.5, to: 4.5, lo: -9, hi: 8, gyok: [-2, 3], cimkeFent: true }, 'a mínusz x négyzet plusz x plusz 6 lefelé nyíló parabolája, gyökei mínusz 2 és 3'),
      cs('r', { mutat: ['gy', 'p', 'pos+jp'] }), sor('blue', '❓', `−${N('x')} + x + 6 ≥ 0`), sor('purple', 'B', '2. út: lefelé nyílik, a gyökök <b>között</b> pozitív')] },
      { say: 'Mindkét úton ugyanaz jön ki: a mínusz 2-től 3-ig tartó zárt intervallum. Próba a nullával: 6 nagyobb vagy egyenlő nulla, igaz.',
        show: [valasz('M = [−2; 3]'), ELL('x = 0 → 6 ≥ 0 ✓')] },
      { say: 'A legtöbben az első utat választják. Csak soha ne felejtsd el megfordítani a jelet!', show: jegyzet('−1-gyel szorzás ⟶ a relációjel <b>megfordul</b>!') },
    ] },
    // 11
    { kicker: 'Nullára rendezés', title: 'Ne ossz x-szel!', steps: [
      { say: 'Oldjuk meg: x négyzet nagyobb vagy egyenlő 5x. Csábító, hogy elosszuk mindkét oldalt x-szel, és x nagyobb vagy egyenlő 5 jöjjön ki.',
      show: [PAR('s', { f: (x) => x * x - 5 * x, from: -1.6, to: 6.6, lo: -7.5, hi: 10, gyok: [0, 5] }, 'az x négyzet mínusz 5x parabolája, gyökei 0 és 5'),
      lev(N('x'), '5x', ': x', { ...NE, tone: 'red' }), lev('x', '5', 'biztos ez?', { ...NE, tone: 'red' })] },
      { say: 'De mi van a mínusz 1-gyel? 1 nagyobb vagy egyenlő mínusz 5: ez igaz! Az osztás elveszítette a negatív megoldásokat. Nem tudjuk, x pozitív vagy negatív, sőt lehet nulla is.',
        show: sor('red', '!', `x = −1:   ${N('(−1)')} = 1 ≥ −5   igaz, pedig −1 &lt; 5`) },
      { say: 'A helyes út: rendezd nullára! Kivonok 5x-et: x négyzet mínusz 5x nagyobb vagy egyenlő nulla. Kiemelem az x-et: x-szer x mínusz 5 nagyobb vagy egyenlő nulla.',
      show: [lev(N('x'), '5x', '− 5x', NE), lev(`${N('x')} − 5x`, '0', 'x kiemelése', NE), lev('x(x − 5)', '0', null, NE)] },
      { say: 'Hol nulla a szorzat? Ahol valamelyik tényezője nulla: a gyökök 0 és 5.', show: [cs('s', { mutat: ['gy'] }), lev(X1, '0', null, { uj: true }), lev(X2, '5')] },
      { say: 'A parabola felfelé nyílik, és a nem negatív részt keressük: a gyökökön kívül, a gyökökkel együtt.',
        show: [cs('s', { mutat: ['p', 'pos+jp'] }), valasz('x ≤ 0   vagy   x ≥ 5')] },
      { say: 'Ha egy tag hiányzik, nem kell megoldóképlet. Ha nincs konstans tag, emelj ki x-et. Ha nincs x-es tag, a négyzetek különbsége segít, mint az x négyzet kisebb, mint 9-nél.',
        show: jegyzet(`c = 0: kiemelés;      b = 0: ${N('x')} − 9 = (x − 3)(x + 3)`) },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg a valós számok halmazán: x négyzet plusz x mínusz 12 kisebb, mint nulla; mínusz x négyzet plusz 4x nagyobb vagy egyenlő nulla; és 3x négyzet mínusz 27 nagyobb, mint nulla. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj(feladat(0, 1, null, null, `Oldd meg a valós számok halmazán!\na)  ${N('x')} + x − 12 &lt; 0          b)  −${N('x')} + 4x ≥ 0          c)  3${N('x')} − 27 &gt; 0`)), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a gyökök összege mínusz 1, a szorzatuk mínusz 12: ez a mínusz 4 és a 3. A parabola felfelé nyílik, a negatív rész a gyökök között van: nyílt intervallum.',
      show: [...GYOKOK(`${N('x')} + x − 12`, OSSZ('−1', '−12'), '−4', '3', { uj: false }), sor('blue', 'a', 'felfelé nyílik, &lt; 0: a gyökök között:   <b>]−4; 3[</b>')] },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'A b) részben kiemelem az x-et: x-szer 4 mínusz x. A gyökök 0 és 4, a parabola lefelé nyílik, így a gyökök között pozitív.',
      show: [lev(`−${N('x')} + 4x`, '0', 'x kiemelése', { ...NE, tone: 'green' }), lev('x(4 − x)', '0', 'gyökök: 0 és 4', { ...NE, tone: 'green' }), sor('green', 'b', 'lefelé nyílik, ≥ 0: a gyökök között:   <b>[0; 4]</b>')] },
      { say: 'A c) részben osztok 3-mal, ez pozitív szám, a jel marad: x négyzet mínusz 9 nagyobb, mint nulla. Szorzattá alakítom: x plusz 3-szor x mínusz 3. A gyökök mínusz 3 és 3, és a gyökökön kívül lesz pozitív.',
      show: [lev(`3${N('x')} − 27`, '0', ': 3', { ...NAGY, tone: 'purple' }), lev(`${N('x')} − 9`, '0', 'szorzattá alakítás', { ...NAGY, tone: 'purple' }), lev('(x + 3)(x − 3)', '0', 'gyökök: −3 és 3', { ...NAGY, tone: 'purple' }), sor('purple', 'c', 'felfelé nyílik, &gt; 0: a gyökökön kívül:   <b>x &lt; −3   vagy   x &gt; 3</b>')] },
      { say: 'Próba a b) részre a 2-vel: mínusz 4 plusz 8, az 4, és az nagyobb, mint nulla. A c) részre a 4-gyel: 48 mínusz 27, az 21, ez is jó.', show: ELL('b) x = 2 → 4 ≥ 0 ✓      c) x = 4 → 21 &gt; 0 ✓') },
    ] },
    // 14
    { kicker: 'Különleges esetek', title: 'Kettős gyök: a parabola érinti a tengelyt', steps: [
      { say: 'Mi van, ha a diszkrimináns nulla? Például x négyzet mínusz 6x plusz 9. Ez teljes négyzet: x mínusz 3 a négyzeten. Egyetlen gyöke van, a 3.',
        show: [PAR('t', { f: (x) => (x - 3) * (x - 3), from: -0.2, to: 6.2, lo: -3, hi: 9.6, gyok: [3] }, 'az x mínusz 3 a négyzeten parabolája, amely a 3-ban érinti a tengelyt'),
          cs('t', { mutat: ['p', 'gy'] }), sor('blue', '0', `${N('x')} − 6x + 9 = ${N('(x − 3)')},   D = 0,   x₀ = 3`)] },
      { say: 'A parabola csak érinti a tengelyt, és nem megy át alá. Mindenhol pozitív, kivéve a 3-at, ahol nulla. Négy reláció, négy különböző válasz!', show: cs('t', { mutat: ['pos+jp'] }) },
      { say: 'Nagyobb, mint nulla: minden valós szám, kivéve a 3-at.', show: sor('green', '&gt;', `${N('(x − 3)')} &gt; 0   ⟶   x ∈ ℝ \\ {3}`) },
      { say: 'Nagyobb vagy egyenlő nulla: minden valós szám.', show: sor('green', '≥', `${N('(x − 3)')} ≥ 0   ⟶   x ∈ ℝ`) },
      { say: 'Kisebb, mint nulla: nincs megoldás, mert egy négyzet nem negatív.', show: sor('red', '&lt;', `${N('(x − 3)')} &lt; 0   ⟶   M = ∅`) },
      { say: 'Kisebb vagy egyenlő nulla: egyetlen megoldás, a 3. Itt rontanak a legtöbben, ezért ilyenkor mindig helyettesítsd be magát a gyököt!', show: sor('purple', '≤', `${N('(x − 3)')} ≤ 0   ⟶   x = 3`) },
    ] },
    // 15
    { kicker: 'Különleges esetek', title: 'Nincs gyök: minden szám, vagy semmi', steps: [
      { say: 'És ha a diszkrimináns negatív? Nézzük az x négyzet mínusz 4x plusz 8-at! D egyenlő 16 mínusz 32, az mínusz 16. Nincs valós gyök.',
      show: [PAR('u', { f: (x) => x * x - 4 * x + 8, from: -1, to: 5, lo: -3, hi: 13.5, gyok: [] }, 'az x négyzet mínusz 4x plusz 8 parabolája, végig az x tengely fölött'),
      sor('blue', '•', `f(x) = ${N('x')} − 4x + 8`), lev('D', '16 − 32'), lev('', '−16', 'negatív: nincs gyök')] },
      { say: 'Ez nem azt jelenti, hogy az egyenlőtlenségnek sincs megoldása! A parabola felfelé nyílik, és nem éri el a tengelyt: végig fölötte halad.', show: cs('u', { mutat: ['p', 'pos+jp'] }) },
      { say: 'Tehát nagyobb, mint nulla: minden valós szám. Kisebb, mint nulla: üres halmaz.', show: [sor('green', '&gt;', `${N('x')} − 4x + 8 &gt; 0   ⟶   x ∈ ℝ`), sor('red', '&lt;', `${N('x')} − 4x + 8 &lt; 0   ⟶   M = ∅`)] },
      { say: 'A szabály: ha nincs gyök, a kifejezés előjele mindenhol az a előjele. A megoldás tehát vagy minden valós szám, vagy üres halmaz.',
        show: kiemelt('purple', 'D &lt; 0', 'A kifejezés előjele mindenhol <b>a előjele</b>   ⟶   a megoldás <b>ℝ</b> vagy <b>∅</b>.') },
      { say: 'Egy lefelé nyíló példa: mínusz x négyzet plusz 2x mínusz 3 kisebb, mint nulla. A D mínusz 8, az a negatív, tehát a kifejezés mindig negatív: minden valós szám megoldás.',
        show: sor('green', '✓', `−${N('x')} + 2x − 3 &lt; 0:   D = −8,   a = −1   ⟶   x ∈ ℝ`) },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a labda', steps: [
      { say: 'És itt a videó eleji kérdés! A labda magassága 20t mínusz 5t négyzet. Mikor van 15 méternél magasabban?',
      show: [PAR('h', { f: (t) => 20 * t - 5 * t * t, from: -0.4, to: 4.6, lo: -3, hi: 23, gyok: [1, 3], cimke: ['', ''], szint: 15, szintCimke: '15 m',
      ytengely: true, tengely: 't', fuggo: 'h', xjel: [1, 2, 3, 4], yjel: [20] }, 'a labda magasságának grafikonja, a 15 méteres szint szaggatott vonallal'),
      cs('h', { mutat: ['p', 'szv'] }), lev(`20t − 5${N('t')}`, '15', '− 15', NAGY)] },
      { say: 'Nullára rendezek, kivonok 15-öt: mínusz 5t négyzet plusz 20t mínusz 15 nagyobb, mint nulla. Osztok mínusz 5-tel, és a jel megfordul: t négyzet mínusz 4t plusz 3 kisebb, mint nulla.', show: [lev(`−5${N('t')} + 20t − 15`, '0', ': (−5),  a jel fordul', NAGY), lev(`${N('t')} − 4t + 3`, '0', null, KIS)] },
      { say: 'A gyökök összege 4, a szorzata 3: ez az 1 és a 3. A parabola felfelé nyílik, a negatív rész a gyökök között van: 1 és 3 másodperc között.',
      show: [cs('h', { mutat: ['gy', 'pos'] }), ...GYOKOK(`${N('t')} − 4t + 3`, OSSZ(4, 3), '1', '3', { v: 't' }), sor('green', '•', '&lt; 0: a gyökök között:   1 &lt; t &lt; 3')] },
      { say: 'A valóságot is nézzük meg! A labda 4 másodperc múlva ér földet, és az 1 és 3 közötti idők ebbe beleférnek.', show: sor('purple', '!', 'valós feltétel: 0 ≤ t ≤ 4 (a labda 4 s múlva földet ér)') },
      { say: 'A válasz: az első és a harmadik másodperc között, vagyis 2 másodpercig van 15 méter fölött. Ellenőrzés: 2 másodpercnél 40 mínusz 20, az 20 méter, ez tényleg több 15-nél.',
        show: [valasz('1 s &lt; t &lt; 3 s,   vagyis 2 másodpercig'), ELL('t = 2 → h = 40 − 20 = 20 &gt; 15 ✓')] },
    ] },
    // 17
    { kicker: 'Alkalmazás', title: 'Értelmezési tartomány', steps: [
      { say: 'Gyakori érettségi kérdés: hol értelmezett a gyök alatt x négyzet mínusz 3x mínusz 10 függvény? A gyök alatt nem állhat negatív szám, tehát x négyzet mínusz 3x mínusz 10 nagyobb vagy egyenlő nulla.',
      show: [sor('blue', '❓', `f(x) = √(${N('x')} − 3x − 10)`), lev(`${N('x')} − 3x − 10`, '0', 'gyök alatt nem lehet negatív', NE)] },
      { say: 'A gyökök összege 3, a szorzata mínusz 10: ez a mínusz 2 és az 5.', show: GYOKOK(`${N('x')} − 3x − 10`, OSSZ(3, '−10'), '−2', '5') },
    ] },
    // 18
    { kicker: 'Alkalmazás', title: 'Értelmezési tartomány – a megoldás', steps: [
      { say: 'A parabola felfelé nyílik, a nem negatív rész a gyökökön kívül van, a gyökökkel együtt.',
      show: [VONAL('d', -5, 8, [-2, 5]), { t: 'do', id: 'd', szakasz: [{ a: null, b: -2, zb: true, tone: 'blue', szint: 1, nev: 'D<sub>f</sub>' }, { a: 5, b: null, za: true, tone: 'blue', szint: 1 }], delay: 1.2 }] },
      { say: 'Az értelmezési tartomány: mínusz végtelentől mínusz 2-ig, és 5-től végtelenig, a végpontokkal együtt.', show: valasz('D<sub>f</sub> = ]−∞; −2] ∪ [5; +∞[') },
      { say: 'Ellenőrzés: a 6 benne van, és 36 mínusz 18 mínusz 10, az 8, ennek van gyöke. A 0 nincs benne, és ott mínusz 10 állna a gyök alatt.', show: ELL('x = 6 → √8 létezik ✓      x = 0 → √(−10) nem létezik ✗') },
      { say: 'Logaritmusnál vigyázz: ott a kifejezés szigorúan pozitív kell legyen, ezért nagyobb jelet írsz, és a gyökök kimaradnak.', show: jegyzet(`lg(${N('x')} − 3x − 10)   ⟶   ${N('x')} − 3x − 10 <b>&gt;</b> 0   (a gyökök kimaradnak)`) },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: gyökvonás egyenlőtlenségben. Az x négyzet kisebb, mint 9-ből nem x kisebb, mint 3 lesz.', show: sor('red', '1', `${N('x')} &lt; 9   ⟶   x &lt; 3   ✗      helyesen:   −3 &lt; x &lt; 3`) },
      { say: 'A második: elmarad a jel megfordítása, amikor negatív számmal szorzol vagy osztasz.', show: sor('red', '2', '· (−1) után a relációjel <b>megfordul</b>') },
      { say: 'A harmadik: osztás x-szel. Rendezz inkább nullára, és emelj ki!', show: sor('red', '3', `${N('x')} ≥ 5x   | : x   ✗      helyesen:   x(x − 5) ≥ 0`) },
      { say: 'A negyedik: kettős gyöknél és negatív diszkriminánsnál a gyors válasz. Ilyenkor a megoldás ℝ, ℝ egy pont nélkül, egyetlen pont vagy üres halmaz lehet.', show: sor('red', '4', 'D = 0 vagy D &lt; 0: ℝ,   ℝ \\ {x₀},   {x₀}   vagy   ∅') },
      { say: 'Az ötödik: és a vagy helyett, vagy fordított végpontok az intervallumban.', show: sor('red', '5', 'x &lt; −2 <b>vagy</b> x &gt; 4;      [−5; −1], nem [−1; −5]') },
      { say: 'Mindegyiket elkapja egy próba egyetlen számmal!', show: jegyzet('Egy próbaszám az eredeti egyenlőtlenségbe: a legtöbb hibát elkapja!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Rendezd nullára, keresd meg a gyököket, nézd meg a nyílásirányt, és olvasd le a megoldást.', show: sor('blue', '1', 'nullára rendezés ⟶ gyökök ⟶ nyílásirány ⟶ leolvasás') },
      { say: 'Felfelé nyíló parabolánál a kisebb jelnél a gyökök között, a nagyobb jelnél a gyökökön kívül van a megoldás.', show: sor('purple', '2', 'a &gt; 0:   &lt; 0  ⟶  a gyökök <b>között</b>,      &gt; 0  ⟶  a gyökökön <b>kívül</b>') },
      { say: 'Ha egyenlőség is megengedett, a gyökök beletartoznak: teli karika, befelé néző zárójel.', show: sor('green', '3', '≤, ≥: teli karika, [ ];      &lt;, &gt;: üres karika, ] [') },
      { say: 'Kettős gyöknél vagy gyök nélkül állj meg egy pillanatra: a megoldás ℝ, ℝ egy pont nélkül, egy pont vagy üres halmaz.', show: sor('amber', '4', 'D = 0 vagy D &lt; 0: gondold végig a négy esetet!') },
      { say: 'És a végén egy próbaszám. A következő videóban érettségi és gyakorló feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Próba egy számmal! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
