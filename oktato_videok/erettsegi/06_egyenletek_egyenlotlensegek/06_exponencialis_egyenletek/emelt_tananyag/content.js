// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/06-egyenletek-egyenlotlensegek/06-exponencialis-egyenletek (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// A középszintű módszereket (közös alap, kiemelés, logaritmus) a ../tananyag tanítja. A grafikonok saját svg-k: ../abrak66.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 26.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { grafikon } = require('../abrak66');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const N = (x) => `${x}<sup>2</sup>`;
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ELVET = (html) => sor('red', '✗', html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 230, koz: 80, big, ...o });
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>', X12 = 'x<sub>1,2</sub>', U1 = 'u<sub>1</sub>', U2 = 'u<sub>2</sub>', U12 = 'u<sub>1,2</sub>';
const LILA = { tone: 'purple' }, LILAUJ = { uj: true, tone: 'purple' };   // a második rész sorai
const KI = { jel: '&lt;' }, NA = { jel: '&gt;' }, KE = { jel: '≤' }, NE = { jel: '≥' };

// 2^x és (1/2)^x grafikonja: növekvő és csökkenő
const MONOTON = grafikon({ from: -3.3, to: 3.3, lo: -1.2, hi: 9.5, w: 640, h: 520, xjel: [-2, -1, 1, 2, 3], yjel: [1, 4, 8],
  gorbek: [
    { k: 'g2', f: (x) => 2 ** x, tone: 'blue', cimke: 'y = 2' + A.fel('x', 46), cx: 2.2, cdx: -120, cdy: -10, lathato: true },
    { k: 'gf', f: (x) => 0.5 ** x, tone: 'red', cimke: 'y = 0,5' + A.fel('x', 46), cx: -2.4, cdx: 112, cdy: 0 }] });

// u ↦ u² − 4u (u > 0) és az y = −p egyenesek: a metszéspontok száma = a megoldások száma
const PARAM = grafikon({ from: -1.2, to: 7.2, lo: -6.2, hi: 5.5, w: 640, h: 560, tengely: 'u', xjel: [2, 4], yjel: [-4, -2, 3],
  gorbek: [{ k: 'f', f: (u) => (u > 0 ? u * u - 4 * u : NaN), tone: 'purple', cimke: 'u² − 4u', cx: 4.95, cdx: -80, cdy: -6, lathato: true }],
  vonalak: [
    { k: 'p2', y: -2, tone: 'green', cimke: 'p = 2' },
    { k: 'p4', y: -4, tone: 'amber', cimke: 'p = 4' },
    { k: 'pn', y: 3, tone: 'blue', cimke: 'p = −3' },
    { k: 'p5', y: -5.6, tone: 'red', cimke: 'p = 5' }] });

module.exports = {
  id: 'erettsegi_6_6_emelt_exponencialis_egyenletek',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Exponenciális egyenletek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az exponenciális egyenletek emelt szintű videója. A középszintű három módszerre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két baktériumtenyészet: az elsőben most 1 millió baktérium van, és óránként duplázódik. A másodikban 3 millió, de óránként csak másfélszeresére nő. Mikor lesz bennük ugyanannyi?',
      show: [{ t: 'iras', text: '1 millió · 2ᵗ', at: 0.2 }, { t: 'iras', text: '3 millió · 1,5ᵗ', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Itt két különböző alap van, és ez emelt szintű trükköt kíván. A videó közben megmutatom.',
      show: [{ t: 'emoji', e: '🦠', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: új ismeretlen, különböző alapok, exponenciális egyenlőtlenség, és paraméteres egyenlet.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Új ismeretlen: u = aˣ', szo: 'új ismeretlen' }, { html: 'Különböző alapok', szo: 'különböző' },
        { html: 'Egyenlőtlenség', szo: 'egyenlőtlenség' }, { html: 'Paraméter', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.6', title: 'Exponenciális egyenletek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az emelt szintű érettségin a 13 feladatsorból 11-ben volt exponenciális egyenlet. A középszintű módszerek itt csak az első lépést jelentik.', show: kiemelt('purple', '13-ból 11 feladatsorban', 'Az első feladat gyakran egy 6–7 pontos exponenciális egyenlet.') },
      { say: 'A leggyakoribb: az egyenletben a 2 az x-ediken és a négyzete is szerepel. Új ismeretlennel másodfokú egyenlet lesz belőle.', show: sor('blue', '1', `új ismeretlen:   ${H(4, 'x')} − 3 · ${H(2, 'x')} − 4 = 0   ⟶   u = ${H(2, 'x')}`) },
      { say: 'Két különböző alap, például 2 és 3: mindkét oldal logaritmusát vesszük.', show: sor('green', '2', `különböző alapok:   ${H(2, 'x')} = ${H(3, 'x − 1')}   ⟶   lg mindkét oldalon`) },
      { say: 'Exponenciális egyenlőtlenség, ahol az alap dönti el, merre áll a relációjel.', show: sor('amber', '3', 'egyenlőtlenség:   1-nél kisebb alapnál a reláció <b>megfordul</b>') },
      { say: 'És paraméteres feladat: mikor van két, egy vagy nulla megoldás?', show: sor('red', '4', 'paraméter:   hány megoldás van p értékétől függően?') },
    ] },
    // 3
    { kicker: 'Új ismeretlen', title: 'Ha a hatvány négyzete is szerepel', steps: [
      { say: 'Oldjuk meg: 4 az x-ediken, mínusz 3-szor 2 az x-ediken, mínusz 4 egyenlő 0. Itt nincs közös hatvány, amit kiemelhetnénk.', show: lev(`${H(4, 'x')} − 3 · ${H(2, 'x')} − 4`, '0', `${H(4, 'x')} = ${N(`(${H(2, 'x')})`)}`) },
      { say: 'A kulcs: 4 az x-ediken az 2 a négyzeten, az x-ediken, vagyis 2 az x-ediken a négyzeten.', show: lev(`${N(`(${H(2, 'x')})`)} − 3 · ${H(2, 'x')} − 4`, '0', `u = ${H(2, 'x')} &gt; 0`) },
      { say: 'Legyen u egyenlő 2 az x-ediken. Rögtön írd mellé: u pozitív! Így egy másodfokú egyenletet kapunk: u négyzet mínusz 3u mínusz 4 egyenlő 0.', show: lev(`${N('u')} − 3u − 4`, '0', 'megoldóképlet') },
      { say: 'A megoldóképlet: 3 plusz-mínusz gyök alatt 9 plusz 16, osztva 2-vel. A gyök alatt 25 van, a gyöke 5.', show: [lev(U12, T('3 ± √(9 + 16)', '2'), '√25 = 5'), lev(U12, T('3 ± 5', '2'))] },
      { say: 'A gyökök: u egyenlő 4 és u egyenlő mínusz 1.', show: [lev(U1, '4'), lev(U2, '−1')] },
    ] },
    // 4
    { kicker: 'Új ismeretlen', title: 'Visszahelyettesítés: u-ból x', steps: [
      { say: 'Az u csak segítség volt, az x-et keressük. Két értéket kaptunk u-ra: 4 és mínusz 1.', show: sor('blue', '•', `u = ${H(2, 'x')}:      u₁ = 4,   u₂ = −1`) },
      { say: 'A mínusz 1-et el kell vetni, mert 2 az x-ediken soha nem negatív.', show: ELVET(`${H(2, 'x')} = −1:   nincs megoldás, mert ${H(2, 'x')} &gt; 0`) },
      { say: 'Marad a 2 az x-ediken egyenlő 4. A 4 az 2 a négyzeten.', show: [lev(H(2, 'x'), '4', `4 = ${H(2, 2)}`), lev(H(2, 'x'), H(2, 2))] },
      { say: 'A hatványalapok megegyeznek, és az exponenciális függvény kölcsönösen egyértelmű, ezért a kitevőknek is meg kell egyezniük: x egyenlő 2.', show: [indok(ALAPOK), lev('x', '2')] },
      { say: 'Ellenőrzés: 16 mínusz 12 mínusz 4, az 0.', show: [valasz('x = <b>2</b>'), ELL(`x = 2 → 16 − 12 − 4 = 0 ✓`)] },
    ] },
    // 5
    { kicker: 'Új ismeretlen', title: 'Előbb bontsd szét a kitevőt!', steps: [
      { say: 'Egy nehezebb: 4 az x plusz egyediken, mínusz 9-szer 2 az x-ediken, plusz 2 egyenlő 0.', show: lev(`${H(4, 'x + 1')} − 9 · ${H(2, 'x')} + 2`, '0', `${H(4, 'x + 1')} = 4 · ${H(4, 'x')}`) },
      { say: 'Az eltolt kitevőt előbb szétbontjuk: 4 az x plusz egyediken az 4-szer 4 az x-ediken, vagyis 4-szer u négyzet. Az u most is 2 az x-ediken, és pozitív.', show: [lev(`4 · ${H(4, 'x')} − 9 · ${H(2, 'x')} + 2`, '0', `u = ${H(2, 'x')} &gt; 0`), lev(`4${N('u')} − 9u + 2`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: 9 plusz-mínusz gyök alatt 81 mínusz 32, osztva 8-cal. A gyök alatt 49 van, a gyöke 7.', show: [lev(U12, T('9 ± √(81 − 32)', '8'), '√49 = 7'), lev(U12, T('9 ± 7', '8'))] },
      { say: 'Plusszal 16 per 8, az 2. Mínusszal 2 per 8, az egy negyed. Most mindkettő pozitív, mindkettő jó!', show: [lev(U1, '2'), lev(U2, T('1', '4'))] },
    ] },
    // 6
    { kicker: 'Új ismeretlen', title: 'Visszahelyettesítés: két megoldás', steps: [
      { say: 'Visszahelyettesítünk. Az első: 2 az x-ediken egyenlő 2, vagyis 2 az elsőn. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 1.', show: [lev(H(2, 'x'), '2', `2 = ${H(2, 1)}`), indok(ALAPOK), lev(X1, '1')] },
      { say: 'A második: 2 az x-ediken egyenlő egy negyed, vagyis 2 a mínusz másodikon. A kitevők itt is megegyeznek: x egyenlő mínusz 2.', show: [lev(H(2, 'x'), T('1', '4'), `${T('1', '4')} = ${H(2, '−2')}`, LILAUJ), lev(H(2, 'x'), H(2, '−2'), 'a kitevők is megegyeznek', LILA), lev(X2, '−2', null, LILA)] },
      { say: 'Ellenőrzés: x egyenlő 1-nél 16 mínusz 18 plusz 2, az 0. x egyenlő mínusz 2-nél egy negyed, mínusz kilenc negyed, plusz 2, az is 0.', show: [valasz('x = <b>1</b>   vagy   x = <b>−2</b>'), ELL(`x = 1 → 16 − 18 + 2 = 0;   x = −2 → ${T('1', '4')} − ${T('9', '4')} + 2 = 0 ✓`)] },
      { say: 'Tipikus hiba: a 4 az x plusz egyediken-t u négyzetnek veszik, és a 4-es szorzó elvész.', show: jegyzet(`${H(4, 'x + 1')} = 4${N('u')},   nem ${N('u')}!`) },
    ] },
    // 7
    { kicker: 'Új ismeretlen', title: 'Reciprokos alak', steps: [
      { say: 'Más alakban is előjön az új ismeretlen. Oldjuk meg: 2 az x-ediken, plusz 2 a 3 mínusz x-ediken, egyenlő 9.', show: lev(`${H(2, 'x')} + ${H(2, '3 − x')}`, '9', `${H(2, '3 − x')} = 8 : ${H(2, 'x')}`) },
      { say: 'A 2 a 3 mínusz x-ediken az 8 per 2 az x-ediken. Legyen u egyenlő 2 az x-ediken, ami pozitív. Így u plusz 8 per u egyenlő 9.', show: [lev(`${H(2, 'x')} + ${T('8', H(2, 'x'))}`, '9', `u = ${H(2, 'x')} &gt; 0`), lev(`u + ${T('8', 'u')}`, '9', '· u')] },
      { say: 'Szorozzunk u-val! Ezt szabad, mert u pozitív, tehát nem nulla. u négyzet plusz 8 egyenlő 9u. Kivonunk 9u-t: u négyzet mínusz 9u plusz 8 egyenlő 0.', show: [lev(`${N('u')} + 8`, '9u', '− 9u'), lev(`${N('u')} − 9u + 8`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: 9 plusz-mínusz gyök alatt 81 mínusz 32, osztva 2-vel. A gyök alatt 49 van, a gyöke 7. A két gyök: 1 és 8.', show: [lev(U12, T('9 ± √(81 − 32)', '2'), '√49 = 7'), lev(U1, `${T('9 − 7', '2')} = 1`), lev(U2, `${T('9 + 7', '2')} = 8`)] },
    ] },
    // 8
    { kicker: 'Új ismeretlen', title: 'Reciprokos alak: visszahelyettesítés', steps: [
      { say: 'Mindkét u pozitív. Az első: 2 az x-ediken egyenlő 1, vagyis 2 a nulladikon. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 0.', show: [lev(H(2, 'x'), '1', `1 = ${H(2, 0)}`), indok(ALAPOK), lev(X1, '0')] },
      { say: 'A második: 2 az x-ediken egyenlő 8, vagyis 2 a harmadikon. A kitevők itt is megegyeznek: x egyenlő 3.', show: [lev(H(2, 'x'), '8', `8 = ${H(2, 3)}`, LILAUJ), lev(H(2, 'x'), H(2, 3), 'a kitevők is megegyeznek', LILA), lev(X2, '3', null, LILA)] },
      { say: 'Ellenőrzés: 1 plusz 8 egyenlő 9, és 8 plusz 1 is 9.', show: [valasz('x = <b>0</b>   vagy   x = <b>3</b>'), ELL(`x = 0 → 1 + 8 = 9;   x = 3 → 8 + 1 = 9 ✓`)] },
    ] },
    // 9
    { kicker: 'Új ismeretlen', title: 'Homogén alak: két különböző alap', steps: [
      { say: 'És ha két különböző alap van, mint itt: 4 az x-ediken, plusz 6 az x-ediken, egyenlő 2-szer 9 az x-ediken?', show: lev(`${H(4, 'x')} + ${H(6, 'x')}`, `2 · ${H(9, 'x')}`, `: ${H(9, 'x')}`) },
      { say: 'Mindhárom tag két alap szorzatából áll: 4 az 2-szer 2, 6 az 2-szer 3, 9 az 3-szor 3. Osszuk el az egészet 9 az x-edikennel! Ez szabad, mert pozitív.', show: lev(`${H(`(${T('4', '9')})`, 'x')} + ${H(`(${T('6', '9')})`, 'x')}`, '2', `u = ${H(`(${T('2', '3')})`, 'x')} &gt; 0`) },
      { say: 'Legyen u egyenlő kétharmad az x-ediken. A négy kilenced az x-ediken ennek a négyzete. Így u négyzet plusz u egyenlő 2. Kivonunk 2-t: u négyzet plusz u mínusz 2 egyenlő 0.', show: [lev(`${N('u')} + u`, '2', '− 2'), lev(`${N('u')} + u − 2`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: mínusz 1 plusz-mínusz gyök alatt 1 plusz 8, osztva 2-vel. A gyök alatt 9 van, a gyöke 3.', show: [lev(U12, T('−1 ± √(1 + 8)', '2'), '√9 = 3'), lev(U12, T('−1 ± 3', '2'))] },
      { say: 'Plusszal 2 per 2, az 1. Mínusszal mínusz 4 per 2, az mínusz 2.', show: [lev(U1, '1'), lev(U2, '−2')] },
    ] },
    // 10
    { kicker: 'Új ismeretlen', title: 'Homogén alak: visszahelyettesítés', steps: [
      { say: 'A mínusz 2-t elvetjük, mert u pozitív.', show: ELVET('u = −2:  elvetjük, mert u &gt; 0') },
      { say: 'Marad a kétharmad az x-ediken egyenlő 1. Az 1 a kétharmad nulladik hatványa.', show: [lev(H(`(${T('2', '3')})`, 'x'), '1', `1 = ${H(`(${T('2', '3')})`, 0)}`), lev(H(`(${T('2', '3')})`, 'x'), H(`(${T('2', '3')})`, 0))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 0.', show: [indok(ALAPOK), lev('x', '0')] },
      { say: 'Ellenőrzés: 1 plusz 1 egyenlő 2-szer 1. Ez a homogén alak: minden tagban ugyanannyi a „fokszám”, ezért az egyik hatvánnyal oszthatunk.', show: [valasz('x = <b>0</b>'), ELL('x = 0 → 1 + 1 = 2 · 1 ✓')] },
    ] },
    // 11
    { kicker: 'Különböző alapok', title: 'Logaritmus mindkét oldalon', steps: [
      { say: 'Most egy olyan egyenlet, ahol a két alapnak semmi köze egymáshoz: 2 az x-ediken egyenlő 3 az x mínusz egyediken.', show: lev(H(2, 'x'), H(3, 'x − 1'), 'mindkét oldal lg-ja') },
      { say: 'Mindkét oldal pozitív, tehát vehetjük mindkét oldal tízes alapú logaritmusát. A kitevők lejönnek szorzónak.', show: lev('x · lg 2', '(x − 1) · lg 3', 'zárójelbontás') },
      { say: 'Bontsuk fel a zárójelet! Aztán hozzáadunk lg 3-at, és kivonunk x-szer lg 2-t. Így az x-es tagok a jobb oldalra kerülnek.', show: [lev('x · lg 2', 'x · lg 3 − lg 3', '+ lg 3 − x · lg 2'), lev('lg 3', 'x · lg 3 − x · lg 2', 'x kiemelése')] },
      { say: 'Kiemeljük az x-et, és osztunk a zárójellel. x egyenlő lg 3 per lg 3 mínusz lg 2, az kb. 2,71.', show: [lev('lg 3', 'x · (lg 3 − lg 2)', ': (lg 3 − lg 2)'), lev(T('lg 3', 'lg 3 − lg 2'), 'x'), lev('2,71', 'x', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: 2 a 2,71-ediken és 3 az 1,71-ediken is kb. 6,54.', show: [valasz(`x = ${T('lg 3', 'lg 3 − lg 2')} = ${T('lg 3', 'lg 1,5')} ≈ <b>2,71</b>`), ELL(`${H(2, '2,71')} ≈ 6,54,   ${H(3, '1,71')} ≈ 6,54 ✓`)] },
      { say: 'Ugyanez gyorsabban: osszuk el mindkét oldalt 2 az x-edikennel és szorozzuk meg 3-mal. Akkor másfél az x-ediken egyenlő 3, és egyetlen logaritmus kell.', show: jegyzet(`Más úton:   ${H(`(${T('3', '2')})`, 'x')} = 3   ⟶   x = log<sub>1,5</sub> 3`) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két tenyészet', steps: [
      { say: 'És itt a videó eleji kérdés! Az első tenyészetben t óra múlva 2 a t-ediken millió baktérium van, a másodikban 3-szor 1,5 a t-ediken millió. Mikor egyenlők?', show: lev(H(2, 't'), `3 · ${H('1,5', 't')}`, `: ${H('1,5', 't')}`) },
      { say: 'Két különböző alap! Osszuk el mindkét oldalt 1,5 a t-edikennel. 2 per 1,5 az négyharmad.', show: [lev(H(`(${T('2', '1,5')})`, 't'), '3', `${T('2', '1,5')} = ${T('4', '3')}`), lev(H(`(${T('4', '3')})`, 't'), '3', 'mindkét oldal lg-ja')] },
      { say: 'Vesszük mindkét oldal logaritmusát, és osztunk lg négyharmaddal: t egyenlő lg 3 per lg négyharmad, az kb. 3,82 óra.', show: [lev(`t · lg ${T('4', '3')}`, 'lg 3', `: lg ${T('4', '3')}`), lev('t', T('lg 3', 'lg (4/3)')), lev('t', '3,82', 'óra', { jel: '≈' })] },
      { say: 'A 0,82 óra kb. 49 perc. Tehát kb. 3 óra 49 perc múlva lesz bennük ugyanannyi, mindkettőben kb. 14 millió.', show: valasz('kb. <b>3 óra 49 perc</b> múlva   (mindkettőben ≈ 14,1 millió)') },
      { say: 'Ellenőrzés: 2 a 3,82-ediken kb. 14,1, és 3-szor 1,5 a 3,82-ediken is kb. 14,1.', show: ELL(`${H(2, '3,82')} ≈ 14,1,   3 · ${H('1,5', '3,82')} ≈ 14,1 ✓`) },
    ] },
    // 13
    { kicker: 'Egyenlőtlenség', title: 'Merre áll a relációjel?', steps: [
      { say: 'Most jönnek az egyenlőtlenségek. Nézd meg a két grafikont! A 2 az x-ediken növekvő: nagyobb kitevőhöz nagyobb érték tartozik.',
        show: [{ ...A.abra('mg', MONOTON, 'a 2 az x-ediken és az egyketted az x-ediken grafikonja'), bal: true, w: 640 }, sor('blue', '↗', `a &gt; 1:  ${H('a', 'u')} &lt; ${H('a', 'v')}  ⟺  u &lt; v`)] },
      { say: 'Az egyketted az x-ediken csökkenő: nagyobb kitevőhöz kisebb érték tartozik.', show: [cs('mg', { mutat: ['gf'] }), sor('red', '↘', `0 &lt; a &lt; 1:  ${H('a', 'u')} &lt; ${H('a', 'v')}  ⟺  u <b>&gt;</b> v`)] },
      { say: 'Tehát ha elhagyjuk az alapot: 1-nél nagyobb alapnál a relációjel marad, 1-nél kisebbnél megfordul.', show: eredmeny('a &gt; 1: <b>marad</b>        0 &lt; a &lt; 1: <b>megfordul</b>') },
      { say: 'És mivel a hatvány mindig pozitív: a 2 az x-ediken nagyobb, mint mínusz 5 minden x-re igaz, a 2 az x-ediken kisebb, mint 0 pedig soha.', show: jegyzet(`${H(2, 'x')} &gt; −5:  minden x valós szám;      ${H(2, 'x')} &lt; 0:  nincs megoldás`) },
    ] },
    // 14
    { kicker: 'Egyenlőtlenség', title: '1. példa: a relációjel marad', steps: [
      { say: 'Első példa: 3 az x négyzet mínusz 4x-ediken kisebb, mint egy huszonheted. Az egy huszonheted 3 a mínusz harmadikon.', show: [lev(H(3, 'x² − 4x'), T('1', '27'), `${T('1', '27')} = ${H(3, '−3')}`, KI), lev(H(3, 'x² − 4x'), H(3, '−3'), null, KI)] },
      { say: 'Az alap 3, nagyobb 1-nél, a függvény növekvő: a reláció marad. x négyzet mínusz 4x kisebb, mint mínusz 3. Hozzáadunk 3-at: x négyzet mínusz 4x plusz 3 kisebb, mint 0.', show: [indok('Az alap 3 &gt; 1, ezért a relációjel marad:'), lev('x² − 4x', '−3', '+ 3', KI), lev('x² − 4x + 3', '0', null, KI)] },
      { say: 'A gyökök a megoldóképlettel: 4 plusz-mínusz gyök alatt 16 mínusz 12, osztva 2-vel. A gyök alatt 4 van, a gyöke 2. Tehát 1 és 3.', show: [lev(X12, `${T('4 ± √(16 − 12)', '2')}  =  ${T('4 ± 2', '2')}`, '√4 = 2', LILAUJ), lev(X1, '1', null, LILA), lev(X2, '3', null, LILA)] },
      { say: 'A parabola felfelé nyílik, ezért a két gyök között negatív: x 1 és 3 között van.', show: valasz('<b>1 &lt; x &lt; 3</b>   (felfelé nyíló parabola)') },
      { say: 'Ellenőrzés x egyenlő 2-vel: 3 a mínusz negyediken egy nyolcvanegyed, az valóban kisebb egy huszonhetednél.', show: ELL(`x = 2 → ${H(3, '−4')} = ${T('1', '81')} &lt; ${T('1', '27')} ✓`) },
    ] },
    // 15
    { kicker: 'Egyenlőtlenség', title: '2. példa: a relációjel megfordul', steps: [
      { say: 'Második példa: egyketted a 3x mínusz egyediken nagyobb, mint egy tizenhatod. Az egy tizenhatod egyketted a negyediken.', show: [lev(H(`(${T('1', '2')})`, '3x − 1'), T('1', '16'), `${T('1', '16')} = ${H(`(${T('1', '2')})`, 4)}`, NA), lev(H(`(${T('1', '2')})`, '3x − 1'), H(`(${T('1', '2')})`, 4), null, NA)] },
      { say: 'Az alap egyketted, kisebb 1-nél, a függvény csökkenő: a reláció megfordul! 3x mínusz 1 kisebb, mint 4.', show: [indok('Az alap 1/2 &lt; 1, ezért a relációjel megfordul:'), lev('3x − 1', '4', '+ 1', KI)] },
      { say: 'Hozzáadunk 1-et: 3x kisebb, mint 5. Osztunk 3-mal: x kisebb, mint öt harmad.', show: [lev('3x', '5', ': 3', KI), lev('x', T('5', '3'), null, KI)] },
      { say: 'Ha nem bízol magadban, írd át 2-es alapra: 2 a mínusz 3x plusz egyediken nagyobb, mint 2 a mínusz negyediken. Az alap 2, ott a reláció marad: mínusz 3x plusz 1 nagyobb, mint mínusz 4.', show: [lev(H(2, '−3x + 1'), H(2, '−4'), 'más úton: 2-es alappal', { ...NA, ...LILAUJ }), lev('−3x + 1', '−4', '− 1', { ...NA, ...LILA })] },
      { say: 'Kivonunk 1-et: mínusz 3x nagyobb, mint mínusz 5. A mínusz 3-mal való osztásnál fordul meg a jel: x kisebb, mint öt harmad. Ugyanaz jött ki!', show: [lev('−3x', '−5', ': (−3),  a jel megfordul', { ...NA, ...LILA }), lev('x', T('5', '3'), null, { ...KI, ...LILA })] },
    ] },
    // 16
    { kicker: 'Egyenlőtlenség', title: 'Egyenlőtlenség új ismeretlennel', steps: [
      { say: 'Az új ismeretlen egyenlőtlenségnél is működik. Oldjuk meg: 4 az x-ediken mínusz 10-szer 2 az x-ediken plusz 16 kisebb vagy egyenlő, mint 0.', show: lev(`${H(4, 'x')} − 10 · ${H(2, 'x')} + 16`, '0', `u = ${H(2, 'x')} &gt; 0`, KE) },
      { say: 'Legyen u egyenlő 2 az x-ediken: u négyzet mínusz 10u plusz 16 kisebb vagy egyenlő 0.', show: lev(`${N('u')} − 10u + 16`, '0', null, KE) },
      { say: 'Hol nulla a bal oldal? A megoldóképlet: 10 plusz-mínusz gyök alatt 100 mínusz 64, osztva 2-vel. A gyök alatt 36 van, a gyöke 6.', show: [lev(U12, T('10 ± √(100 − 64)', '2'), '√36 = 6', LILAUJ), lev(U12, T('10 ± 6', '2'), null, LILA)] },
      { say: 'A gyökök 2 és 8.', show: [lev(U1, '2', null, LILA), lev(U2, '8', null, LILA)] },
      { say: 'A parabola felfelé nyílik, ezért a két gyök között nem pozitív: u 2 és 8 között van.', show: sor('green', '•', 'felfelé nyíló parabola   ⟶   2 ≤ u ≤ 8') },
    ] },
    // 17
    { kicker: 'Egyenlőtlenség', title: 'Vissza az x-re', steps: [
      { say: 'Visszahelyettesítve: 2 az x-ediken 2 és 8 között van. A 2 az 2 az elsőn, a 8 az 2 a harmadikon.', show: [lev(`2 ≤ ${H(2, 'x')}`, '8', `2 = ${H(2, 1)},   8 = ${H(2, 3)}`, KE), lev(`${H(2, 1)} ≤ ${H(2, 'x')}`, H(2, 3), null, KE)] },
      { say: 'Az alap 2, nagyobb 1-nél, ezért a reláció marad: x 1 és 3 között van.', show: [indok('Az alap 2 &gt; 1, ezért a relációjel marad:'), lev('1 ≤ x', '3', null, KE)] },
      { say: 'A számegyenesen ez a zárt intervallum 1-től 3-ig.', show: [VONAL('n', -1, 5, [1, 3]), { t: 'do', id: 'n', szakasz: [{ a: 1, b: 3, za: true, zb: true, tone: 'green', szint: 1, nev: 'x' }], delay: 1.2 }] },
      { say: 'Ellenőrzés x egyenlő 2-vel: 16 mínusz 40 plusz 16, az mínusz 8, valóban kisebb 0-nál.', show: [valasz('<b>1 ≤ x ≤ 3</b>,   azaz   x ∈ [1; 3]'), ELL('x = 2 → 16 − 40 + 16 = −8 ≤ 0 ✓')] },
    ] },
    // 18
    { kicker: 'Egyenlőtlenség', title: 'Ha az egyik ág kiesik', steps: [
      { say: 'Egy másik: 9 az x-ediken mínusz 2-szer 3 az x-ediken mínusz 3 nagyobb, mint 0.', show: lev(`${H(9, 'x')} − 2 · ${H(3, 'x')} − 3`, '0', `u = ${H(3, 'x')} &gt; 0`, NA) },
      { say: 'Legyen u egyenlő 3 az x-ediken: u négyzet mínusz 2u mínusz 3 nagyobb 0-nál.', show: lev(`${N('u')} − 2u − 3`, '0', null, NA) },
      { say: 'Hol nulla a bal oldal? A megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 12, osztva 2-vel. A gyök alatt 16 van, a gyöke 4.', show: [lev(U12, T('2 ± √(4 + 12)', '2'), '√16 = 4', LILAUJ), lev(U12, T('2 ± 4', '2'), null, LILA)] },
      { say: 'A gyökök mínusz 1 és 3.', show: [lev(U1, '−1', null, LILA), lev(U2, '3', null, LILA)] },
      { say: 'A parabola felfelé nyílik, ezért a két gyökön kívül pozitív: u kisebb, mint mínusz 1, vagy u nagyobb, mint 3.', show: sor('green', '•', 'felfelé nyíló parabola   ⟶   u &lt; −1   vagy   u &gt; 3') },
    ] },
    // 19
    { kicker: 'Egyenlőtlenség', title: 'Az egyik ág kiesik: vissza az x-re', steps: [
      { say: 'Az u kisebb, mint mínusz 1 ág kiesik, mert u pozitív.', show: ELVET(`${H(3, 'x')} &lt; −1:   lehetetlen, mert ${H(3, 'x')} &gt; 0`) },
      { say: 'Marad a 3 az x-ediken nagyobb, mint 3. A 3 az 3 az elsőn. Az alap nagyobb 1-nél, a reláció marad: x nagyobb, mint 1.', show: [lev(H(3, 'x'), '3', `3 = ${H(3, 1)}`, NA), lev(H(3, 'x'), H(3, 1), null, NA), indok('Az alap 3 &gt; 1, ezért a relációjel marad:'), lev('x', '1', null, NA)] },
      { say: 'Ellenőrzés x egyenlő 2-vel: 81 mínusz 18 mínusz 3, az 60, pozitív. x egyenlő 0-val: 1 mínusz 2 mínusz 3, az mínusz 4, valóban nem jó.', show: [valasz('<b>x &gt; 1</b>'), ELL('x = 2 → 60 &gt; 0 ✓;   x = 0 → −4, nem megoldás ✓')] },
      { say: 'A szabály: az u-ra kapott intervallumot mindig metszd az u nagyobb, mint 0 feltétellel!', show: jegyzet('Az u-ra kapott megoldást metszd az u &gt; 0 feltétellel!') },
    ] },
    // 20
    { kicker: 'Paraméter', title: 'Hány megoldás van?', steps: [
      { say: 'Végül egy paraméteres kérdés: hány megoldása van a 9 az x-ediken mínusz 4-szer 3 az x-ediken plusz p egyenlő 0 egyenletnek, p értékétől függően?',
        show: [{ ...A.abra('pa', PARAM, 'az u négyzet mínusz 4u grafikonja u nagyobb mint nulla esetén, és vízszintes egyenesek'), bal: true, w: 640 }, lev(`${H(9, 'x')} − 4 · ${H(3, 'x')} + p`, '0', `u = ${H(3, 'x')} &gt; 0`)] },
      { say: 'Legyen u egyenlő 3 az x-ediken: u négyzet mínusz 4u plusz p egyenlő 0. Kivonunk p-t: u négyzet mínusz 4u egyenlő mínusz p.', show: [lev(`${N('u')} − 4u + p`, '0', '− p'), lev(`${N('u')} − 4u`, '−p')] },
      { say: 'Minden pozitív u-hoz pontosan egy x tartozik. Tehát annyi megoldás van, ahányszor a mínusz p magasságú egyenes metszi a görbe u nagyobb, mint 0 részét.', show: sor('blue', '•', 'ahány pozitív u, annyi x') },
      { say: 'Ha p egyenlő 2, az egyenes kétszer metszi a görbét: két megoldás. Ez így van, ha p 0 és 4 között van.', show: [cs('pa', { mutat: ['p2'] }), sor('green', '•', '0 &lt; p &lt; 4:   <b>két</b> megoldás')] },
      { say: 'Ha p egyenlő 4, az egyenes érinti a görbe alját: egyetlen u, a 2. Ha p negatív vagy nulla, az egyenes csak egyszer metszi a pozitív részt.', show: [cs('pa', { mutat: ['p4', 'pn'] }), sor('amber', '•', 'p = 4   vagy   p ≤ 0:   <b>egy</b> megoldás')] },
      { say: 'Ha p nagyobb, mint 4, az egyenes a görbe alja alatt halad: nincs megoldás.', show: [cs('pa', { mutat: ['p5'] }), sor('red', '•', 'p &gt; 4:   <b>nincs</b> megoldás')] },
    ] },
    // 21
    { kicker: 'Paraméter', title: 'Ugyanez algebrával', steps: [
      { say: 'Algebrával is megkapjuk, mikor van két megoldás. Az u négyzet mínusz 4u plusz p egyenlő 0 egyenletnek két különböző pozitív gyöke kell. Ehhez a diszkrimináns pozitív, és a gyökök összege és szorzata is pozitív.', show: [sor('blue', '?', `${N('u')} − 4u + p = 0:   két különböző pozitív gyök`), jegyzet('Két pozitív gyök:  D &gt; 0,  u₁ + u₂ &gt; 0,  u₁u₂ &gt; 0')] },
      { say: 'A diszkrimináns: 16 mínusz 4p nagyobb 0-nál. Hozzáadunk 4p-t: 16 nagyobb, mint 4p. Osztunk 4-gyel: 4 nagyobb, mint p.', show: [lev('16 − 4p', '0', '+ 4p', NA), lev('16', '4p', ': 4', NA), lev('4', 'p', null, NA)] },
      { say: 'A gyökök összege 4, ez mindig pozitív. A szorzatuk p, tehát p is pozitív.', show: [lev(`${U1} + ${U2}`, '4', '4 &gt; 0  ✓', LILAUJ), lev(`${U1} · ${U2}`, 'p', 'p &gt; 0 kell', LILA)] },
      { say: 'A kettő együtt: p 0 és 4 között van. Ugyanaz, mint a grafikonon.', show: valasz('két megoldás:   <b>0 &lt; p &lt; 4</b>') },
    ] },
    // 22
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a negatív u nem kerül elvetésre. A 2 az x-ediken egyenlő mínusz 1-ből nem lesz semmilyen x.', show: sor('red', '1', `u = ${H(2, 'x')} = −1   ⟶   nincs x – vesd el, és írd le, miért!`) },
      { say: 'A második: az eltolt kitevő. A 3 az x plusz egyediken nem u, hanem 3u.', show: sor('red', '2', `${H(3, 'x + 1')} = 3u,   ${H(4, 'x + 1')} = 4${N('u')}`) },
      { say: 'A harmadik: 1-nél kisebb alapnál elfelejted megfordítani a relációt.', show: sor('red', '3', `${H(`(${T('1', '2')})`, 'u')} &gt; ${H(`(${T('1', '2')})`, 'v')}   ⟹   u <b>&lt;</b> v`) },
      { say: 'A negyedik: logaritmálásnál a szorzat. Az lg 5-ször 2 az x-ediken az lg 5 plusz x-szer lg 2, nem 5x-szer lg 2.', show: sor('red', '4', `lg(5 · ${H(2, 'x')}) = lg 5 + x · lg 2,   nem 5x · lg 2`) },
      { say: 'Az ötödik: egyenlőtlenségnél negatív számmal osztasz, és nem fordítod meg a relációt. Az lg 0,5 is negatív!', show: sor('red', '5', 'lg 0,5 &lt; 0:   ha ezzel osztasz, a reláció megfordul!') },
    ] },
    // 23
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg: 25 az x-ediken mínusz 6-szor 5 az x-ediken plusz 5 egyenlő 0; és 0,2 az x mínusz 2-ediken nagyobb vagy egyenlő 25. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Oldd meg a valós számok halmazán!\na)  ${H(25, 'x')} − 6 · ${H(5, 'x')} + 5 = 0          b)  ${H('0,2', 'x − 2')} ≥ 25` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 24
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a) megoldás', steps: [
      { say: 'Az a) részben u egyenlő 5 az x-ediken, ami pozitív: u négyzet mínusz 6u plusz 5 egyenlő 0.', show: [lev(`${H(25, 'x')} − 6 · ${H(5, 'x')} + 5`, '0', `u = ${H(5, 'x')} &gt; 0`), lev(`${N('u')} − 6u + 5`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlet: 6 plusz-mínusz gyök alatt 36 mínusz 20, osztva 2-vel. A gyök alatt 16 van, a gyöke 4. A gyökök: 1 és 5, mindkettő pozitív.', show: [lev(U12, T('6 ± √(36 − 20)', '2'), '√16 = 4'), lev(U1, `${T('6 − 4', '2')} = 1`), lev(U2, `${T('6 + 4', '2')} = 5`)] },
      { say: 'Vissza az x-re! 5 az x-ediken egyenlő 1, vagyis 5 a nulladikon. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 0.', show: [lev(H(5, 'x'), H(5, 0), `1 = ${H(5, 0)}`, LILAUJ), indok(ALAPOK), lev(X1, '0', null, LILA)] },
      { say: 'Ugyanígy 5 az x-ediken egyenlő 5, vagyis 5 az elsőn: x egyenlő 1.', show: [lev(H(5, 'x'), H(5, 1), `5 = ${H(5, 1)}`, LILA), lev(X2, '1', null, LILA)] },
      { say: 'Ellenőrzés: 1 mínusz 6 plusz 5 az 0, és 25 mínusz 30 plusz 5 is 0.', show: ELL('x = 0 → 1 − 6 + 5 = 0;   x = 1 → 25 − 30 + 5 = 0 ✓') },
    ] },
    // 25
    { kicker: 'Gyakorlás', title: 'Most te jössz! – b) megoldás', steps: [
      { say: 'A b) részben 0,2 az 5 a mínusz elsőn, 25 az 5 a négyzeten. A kitevőket összeszorozzuk: 5 a 2 mínusz x-ediken nagyobb vagy egyenlő 5 a négyzeten.', show: [lev(H('0,2', 'x − 2'), '25', `0,2 = ${H(5, '−1')},   25 = ${H(5, 2)}`, NE), lev(H(5, '2 − x'), H(5, 2), null, NE)] },
      { say: 'Az alap 5, nagyobb 1-nél, a reláció marad: 2 mínusz x legalább 2.', show: [indok('Az alap 5 &gt; 1, ezért a relációjel marad:'), lev('2 − x', '2', '− 2', NE)] },
      { say: 'Kivonunk 2-t: mínusz x legalább 0. Szorzunk mínusz 1-gyel, a jel megfordul: x legfeljebb 0.', show: [lev('−x', '0', '· (−1),  a jel megfordul', NE), lev('x', '0', null, KE)] },
      { say: 'Ellenőrzés: x egyenlő 0-nál 0,2 a mínusz másodikon pont 25. x egyenlő mínusz 1-nél 0,2 a mínusz harmadikon 125, az több, mint 25.', show: [valasz('<b>x ≤ 0</b>'), ELL(`x = 0 → ${H('0,2', '−2')} = 25 ✓;   x = −1 → ${H('0,2', '−3')} = 125 ≥ 25 ✓`)] },
    ] },
    // 26
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha a hatvány négyzete is szerepel: u egyenlő a az x-ediken, u pozitív, és a negatív gyököt elvetjük.', show: sor('blue', '1', `u = ${H('a', 'x')} &gt; 0   –   a nem pozitív u-t elvetjük`) },
      { say: 'Reciprokos alaknál u-val szorzunk, homogén alaknál az egyik hatvánnyal osztunk.', show: sor('green', '2', `reciprokos: · u        homogén: : ${H('b', '2x')}`) },
      { say: 'Különböző alapoknál mindkét oldal logaritmusát vesszük.', show: sor('purple', '3', `${H('a', 'f(x)')} = ${H('b', 'g(x)')}   ⟶   f(x) · lg a = g(x) · lg b`) },
      { say: 'Egyenlőtlenségnél 1-nél kisebb alapnál a reláció megfordul. Paraméternél pedig: hány pozitív u-gyök van?', show: sor('amber', '4', 'alap &lt; 1: a reláció fordul      paraméter: hány pozitív u van?') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
