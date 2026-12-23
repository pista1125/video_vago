// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/06-egyenletek-egyenlotlensegek/06-exponencialis-egyenletek (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// A középszintű módszereket (közös alap, kiemelés, logaritmus) a ../tananyag tanítja. A grafikonok saját svg-k: ../abrak66.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { grafikon } = require('../abrak66');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const N = (x) => `${x}<sup>2</sup>`;
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ELVET = (html) => sor('red', '✗', html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 230, koz: 80, big, ...o });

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
      { say: 'Oldjuk meg: 4 az x-ediken, mínusz 3-szor 2 az x-ediken, mínusz 4 egyenlő 0. Itt nincs közös hatvány, amit kiemelhetnénk.', show: sor('blue', '?', `${H(4, 'x')} − 3 · ${H(2, 'x')} − 4 = 0`) },
      { say: 'A kulcs: 4 az x-ediken az 2 a négyzeten, az x-ediken, vagyis 2 az x-ediken a négyzeten.', show: sor('blue', '1', `${H(4, 'x')} = ${H(`(${H(2, 2)})`, 'x')} = ${N(`(${H(2, 'x')})`)}`) },
      { say: 'Legyen u egyenlő 2 az x-ediken. Rögtön írd mellé: u pozitív! Így egy másodfokú egyenletet kapunk: u négyzet mínusz 3u mínusz 4 egyenlő 0.', show: sor('green', '2', `u = ${H(2, 'x')} &gt; 0:      ${N('u')} − 3u − 4 = 0`) },
      { say: 'A gyökök: u egyenlő 4 és u egyenlő mínusz 1.', show: sor('green', '3', `(u − 4)(u + 1) = 0   ⟶   u = 4   vagy   u = −1`) },
      { say: 'A mínusz 1-et el kell vetni, mert 2 az x-ediken soha nem negatív.', show: ELVET(`${H(2, 'x')} = −1:   nincs megoldás, mert ${H(2, 'x')} &gt; 0`) },
      { say: 'A 2 az x-ediken egyenlő 4-ből x egyenlő 2. Ellenőrzés: 16 mínusz 12 mínusz 4, az 0.', show: [valasz('x = <b>2</b>'), ELL(`x = 2 → 16 − 12 − 4 = 0 ✓`)] },
    ] },
    // 4
    { kicker: 'Új ismeretlen', title: 'Előbb bontsd szét a kitevőt!', steps: [
      { say: 'Egy nehezebb: 4 az x plusz egyediken, mínusz 9-szer 2 az x-ediken, plusz 2 egyenlő 0.', show: sor('blue', '?', `${H(4, 'x + 1')} − 9 · ${H(2, 'x')} + 2 = 0`) },
      { say: 'Az eltolt kitevőt előbb szétbontjuk: 4 az x plusz egyediken az 4-szer 4 az x-ediken, vagyis 4-szer u négyzet.', show: sor('blue', '1', `${H(4, 'x + 1')} = 4 · ${H(4, 'x')} = 4${N('u')},     u = ${H(2, 'x')} &gt; 0`) },
      { say: 'Így 4u négyzet mínusz 9u plusz 2 egyenlő 0. A megoldóképlettel u egyenlő 2 vagy u egyenlő egy negyed. Most mindkettő pozitív!', show: sor('green', '2', `4${N('u')} − 9u + 2 = 0   ⟶   u = 2   vagy   u = ${T('1', '4')}`) },
      { say: 'Visszahelyettesítünk: 2 az x-ediken egyenlő 2-ből x egyenlő 1, 2 az x-ediken egyenlő egy negyedből x egyenlő mínusz 2.', show: sor('purple', '3', `${H(2, 'x')} = 2  ⟶  x = 1          ${H(2, 'x')} = ${T('1', '4')} = ${H(2, '−2')}  ⟶  x = −2`) },
      { say: 'Ellenőrzés: x egyenlő 1-nél 16 mínusz 18 plusz 2, az 0. x egyenlő mínusz 2-nél egy negyed, mínusz kilenc negyed, plusz 2, az is 0.', show: [valasz('x = <b>1</b>   vagy   x = <b>−2</b>'), ELL(`x = 1 → 16 − 18 + 2 = 0;   x = −2 → ${T('1', '4')} − ${T('9', '4')} + 2 = 0 ✓`)] },
      { say: 'Tipikus hiba: a 4 az x plusz egyediken-t u négyzetnek veszik, és a 4-es szorzó elvész.', show: jegyzet(`${H(4, 'x + 1')} = 4${N('u')},   nem ${N('u')}!`) },
    ] },
    // 5
    { kicker: 'Új ismeretlen', title: 'Reciprokos alak', steps: [
      { say: 'Más alakban is előjön az új ismeretlen. Oldjuk meg: 2 az x-ediken, plusz 2 a 3 mínusz x-ediken, egyenlő 9.', show: sor('blue', '?', `${H(2, 'x')} + ${H(2, '3 − x')} = 9`) },
      { say: 'A 2 a 3 mínusz x-ediken az 8 per 2 az x-ediken. u-val: u plusz 8 per u egyenlő 9.', show: sor('blue', '1', `${H(2, '3 − x')} = ${T('8', H(2, 'x'))}   ⟶   u + ${T('8', 'u')} = 9,     u &gt; 0`) },
      { say: 'Szorozzunk u-val! Ezt szabad, mert u pozitív, tehát nem nulla. u négyzet mínusz 9u plusz 8 egyenlő 0.', show: sor('green', '2', `${N('u')} − 9u + 8 = 0   ⟶   u = 1   vagy   u = 8`) },
      { say: 'Visszahelyettesítve: 2 az x-ediken egyenlő 1-ből x egyenlő 0, 2 az x-ediken egyenlő 8-ból x egyenlő 3.', show: sor('purple', '3', `${H(2, 'x')} = 1 = ${H(2, 0)}  ⟶  x = 0          ${H(2, 'x')} = 8  ⟶  x = 3`) },
      { say: 'Ellenőrzés: 1 plusz 8 egyenlő 9, és 8 plusz 1 is 9.', show: [valasz('x = <b>0</b>   vagy   x = <b>3</b>'), ELL(`x = 0 → 1 + 8 = 9;   x = 3 → 8 + 1 = 9 ✓`)] },
    ] },
    // 6
    { kicker: 'Új ismeretlen', title: 'Homogén alak: két különböző alap', steps: [
      { say: 'És ha két különböző alap van, mint itt: 4 az x-ediken, plusz 6 az x-ediken, egyenlő 2-szer 9 az x-ediken?', show: sor('blue', '?', `${H(4, 'x')} + ${H(6, 'x')} = 2 · ${H(9, 'x')}`) },
      { say: 'Mindhárom tag két alap szorzatából áll: 4 az 2-szer 2, 6 az 2-szer 3, 9 az 3-szor 3. Osszuk el az egészet 9 az x-edikennel! Ez szabad, mert pozitív.', show: sor('blue', '1', `: ${H(9, 'x')}   ⟶   ${H(`(${T('4', '9')})`, 'x')} + ${H(`(${T('6', '9')})`, 'x')} = 2`) },
      { say: 'Legyen u egyenlő kétharmad az x-ediken. A négy kilenced az x-ediken ennek a négyzete. Így u négyzet plusz u mínusz 2 egyenlő 0.', show: sor('green', '2', `u = ${H(`(${T('2', '3')})`, 'x')} &gt; 0:      ${N('u')} + u − 2 = 0   ⟶   u = 1   vagy   u = −2`) },
      { say: 'A mínusz 2-t elvetjük. Kétharmad az x-ediken egyenlő 1-ből x egyenlő 0.', show: [ELVET('u = −2:  elvetjük, mert u &gt; 0'), sor('purple', '3', `${H(`(${T('2', '3')})`, 'x')} = 1   ⟶   x = 0`)] },
      { say: 'Ellenőrzés: 1 plusz 1 egyenlő 2-szer 1. Ez a homogén alak: minden tagban ugyanannyi a „fokszám”, ezért az egyik hatvánnyal oszthatunk.', show: [valasz('x = <b>0</b>'), ELL('x = 0 → 1 + 1 = 2 · 1 ✓')] },
    ] },
    // 7
    { kicker: 'Különböző alapok', title: 'Logaritmus mindkét oldalon', steps: [
      { say: 'Most egy olyan egyenlet, ahol a két alapnak semmi köze egymáshoz: 2 az x-ediken egyenlő 3 az x mínusz egyediken.', show: sor('blue', '?', `${H(2, 'x')} = ${H(3, 'x − 1')}`) },
      { say: 'Mindkét oldal pozitív, tehát vehetjük mindkét oldal tízes alapú logaritmusát. A kitevők lejönnek szorzónak.', show: sor('blue', '1', 'x · lg 2 = (x − 1) · lg 3') },
      { say: 'Bontsuk fel a zárójelet, és rendezzük az x-es tagokat egy oldalra: x-szer lg 3 mínusz lg 2 egyenlő lg 3.', show: sor('green', '2', 'x · lg 2 = x · lg 3 − lg 3   ⟶   x · (lg 3 − lg 2) = lg 3') },
      { say: 'Kiemeltük az x-et, most osztunk. x egyenlő lg 3 per lg 3 mínusz lg 2, az kb. 2,71.', show: sor('purple', '3', `x = ${T('lg 3', 'lg 3 − lg 2')} ≈ 2,71`) },
      { say: 'Ellenőrzés: 2 a 2,71-ediken és 3 az 1,71-ediken is kb. 6,54.', show: [valasz(`x = ${T('lg 3', 'lg 3 − lg 2')} = ${T('lg 3', 'lg 1,5')} ≈ <b>2,71</b>`), ELL(`${H(2, '2,71')} ≈ 6,54,   ${H(3, '1,71')} ≈ 6,54 ✓`)] },
      { say: 'Ugyanez gyorsabban: osszuk el mindkét oldalt 2 az x-edikennel és szorozzuk meg 3-mal. Akkor másfél az x-ediken egyenlő 3, és egyetlen logaritmus kell.', show: jegyzet(`Más úton:   ${H(`(${T('3', '2')})`, 'x')} = 3   ⟶   x = log<sub>1,5</sub> 3`) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: két tenyészet', steps: [
      { say: 'És itt a videó eleji kérdés! Az első tenyészetben t óra múlva 2 a t-ediken millió baktérium van, a másodikban 3-szor 1,5 a t-ediken millió. Mikor egyenlők?', show: sor('blue', '❓', `${H(2, 't')} = 3 · ${H('1,5', 't')}`) },
      { say: 'Két különböző alap! Osszuk el mindkét oldalt 1,5 a t-edikennel. 2 per 1,5 az négyharmad.', show: sor('blue', '1', `${H(`(${T('2', '1,5')})`, 't')} = 3   ⟶   ${H(`(${T('4', '3')})`, 't')} = 3`) },
      { say: 'Logaritmussal: t egyenlő lg 3 per lg négyharmad, az kb. 3,82 óra.', show: sor('purple', '2', `t = ${T('lg 3', `lg ${T('4', '3')}`)} ≈ 3,82 óra`) },
      { say: 'A 0,82 óra kb. 49 perc. Tehát kb. 3 óra 49 perc múlva lesz bennük ugyanannyi, mindkettőben kb. 14 millió.', show: valasz('kb. <b>3 óra 49 perc</b> múlva   (mindkettőben ≈ 14,1 millió)') },
      { say: 'Ellenőrzés: 2 a 3,82-ediken kb. 14,1, és 3-szor 1,5 a 3,82-ediken is kb. 14,1.', show: ELL(`${H(2, '3,82')} ≈ 14,1,   3 · ${H('1,5', '3,82')} ≈ 14,1 ✓`) },
    ] },
    // 9
    { kicker: 'Egyenlőtlenség', title: 'Merre áll a relációjel?', steps: [
      { say: 'Most jönnek az egyenlőtlenségek. Nézd meg a két grafikont! A 2 az x-ediken növekvő: nagyobb kitevőhöz nagyobb érték tartozik.',
        show: [{ ...A.abra('mg', MONOTON, 'a 2 az x-ediken és az egyketted az x-ediken grafikonja'), bal: true, w: 640 }, sor('blue', '↗', `a &gt; 1:  ${H('a', 'u')} &lt; ${H('a', 'v')}  ⟺  u &lt; v`)] },
      { say: 'Az egyketted az x-ediken csökkenő: nagyobb kitevőhöz kisebb érték tartozik.', show: [cs('mg', { mutat: ['gf'] }), sor('red', '↘', `0 &lt; a &lt; 1:  ${H('a', 'u')} &lt; ${H('a', 'v')}  ⟺  u <b>&gt;</b> v`)] },
      { say: 'Tehát ha elhagyjuk az alapot: 1-nél nagyobb alapnál a relációjel marad, 1-nél kisebbnél megfordul.', show: eredmeny('a &gt; 1: <b>marad</b>        0 &lt; a &lt; 1: <b>megfordul</b>') },
      { say: 'És mivel a hatvány mindig pozitív: a 2 az x-ediken nagyobb, mint mínusz 5 minden x-re igaz, a 2 az x-ediken kisebb, mint 0 pedig soha.', show: jegyzet(`${H(2, 'x')} &gt; −5:  minden x valós szám;      ${H(2, 'x')} &lt; 0:  nincs megoldás`) },
    ] },
    // 10
    { kicker: 'Egyenlőtlenség', title: 'Két példa', steps: [
      { say: 'Első példa: 3 az x négyzet mínusz 4x-ediken kisebb, mint egy huszonheted. Az egy huszonheted 3 a mínusz harmadikon.', show: sor('blue', '1', `${H(3, 'x² − 4x')} &lt; ${H(3, '−3')}`) },
      { say: 'Az alap 3, nagyobb 1-nél: a reláció marad. x négyzet mínusz 4x plusz 3 kisebb, mint 0. A gyökök 1 és 3, a parabola felfelé nyílik: 1 és 3 között negatív.', show: sor('green', '', `x² − 4x &lt; −3   ⟶   (x − 1)(x − 3) &lt; 0   ⟶   1 &lt; x &lt; 3`) },
      { say: 'Ellenőrzés x egyenlő 2-vel: 3 a mínusz negyediken egy nyolcvanegyed, az valóban kisebb egy huszonhetednél.', show: ELL(`x = 2 → ${H(3, '−4')} = ${T('1', '81')} &lt; ${T('1', '27')} ✓`) },
      { say: 'Második példa: egyketted a 3x mínusz egyediken nagyobb, mint egy tizenhatod. Az egy tizenhatod egyketted a negyediken.', show: sor('purple', '2', `${H(`(${T('1', '2')})`, '3x − 1')} &gt; ${H(`(${T('1', '2')})`, 4)}`) },
      { say: 'Az alap egyketted, kisebb 1-nél: a reláció megfordul! 3x mínusz 1 kisebb, mint 4, tehát x kisebb, mint öt harmad.', show: sor('red', '', `0 &lt; ${T('1', '2')} &lt; 1:   3x − 1 <b>&lt;</b> 4   ⟶   x &lt; ${T('5', '3')}`) },
      { say: 'Ha nem bízol magadban, írd át 2-es alapra: 2 a mínusz 3x plusz egyediken nagyobb, mint 2 a mínusz negyediken. Ott a reláció marad, és a mínusszal való osztásnál fordul meg.', show: jegyzet(`Más úton:   ${H(2, '−3x + 1')} &gt; ${H(2, '−4')}   ⟶   −3x + 1 &gt; −4   ⟶   x &lt; ${T('5', '3')}`) },
    ] },
    // 11
    { kicker: 'Egyenlőtlenség', title: 'Egyenlőtlenség új ismeretlennel', steps: [
      { say: 'Az új ismeretlen egyenlőtlenségnél is működik. Oldjuk meg: 4 az x-ediken mínusz 10-szer 2 az x-ediken plusz 16 kisebb vagy egyenlő, mint 0.', show: sor('blue', '?', `${H(4, 'x')} − 10 · ${H(2, 'x')} + 16 ≤ 0`) },
      { say: 'u egyenlő 2 az x-ediken: u négyzet mínusz 10u plusz 16 kisebb vagy egyenlő 0. A gyökök 2 és 8, tehát u 2 és 8 között van.', show: sor('green', '1', `${N('u')} − 10u + 16 ≤ 0   ⟶   (u − 2)(u − 8) ≤ 0   ⟶   2 ≤ u ≤ 8`) },
      { say: 'Visszahelyettesítve: 2 az x-ediken 2 és 8 között. A 2 az 2 az elsőn, a 8 az 2 a harmadikon. Az alap nagyobb 1-nél, tehát x 1 és 3 között van.', show: sor('purple', '2', `${H(2, 1)} ≤ ${H(2, 'x')} ≤ ${H(2, 3)}   ⟶   1 ≤ x ≤ 3`) },
      { say: 'A számegyenesen ez a zárt intervallum 1-től 3-ig.', show: [VONAL('n', -1, 5, [1, 3]), { t: 'do', id: 'n', szakasz: [{ a: 1, b: 3, za: true, zb: true, tone: 'green', szint: 1, nev: 'x' }], delay: 1.2 }] },
      { say: 'Ellenőrzés x egyenlő 2-vel: 16 mínusz 40 plusz 16, az mínusz 8, valóban kisebb 0-nál.', show: [valasz('<b>1 ≤ x ≤ 3</b>,   azaz   x ∈ [1; 3]'), ELL('x = 2 → 16 − 40 + 16 = −8 ≤ 0 ✓')] },
    ] },
    // 12
    { kicker: 'Egyenlőtlenség', title: 'Ha az egyik ág kiesik', steps: [
      { say: 'Egy másik: 9 az x-ediken mínusz 2-szer 3 az x-ediken mínusz 3 nagyobb, mint 0.', show: sor('blue', '?', `${H(9, 'x')} − 2 · ${H(3, 'x')} − 3 &gt; 0`) },
      { say: 'u egyenlő 3 az x-ediken: u négyzet mínusz 2u mínusz 3 nagyobb 0-nál. A gyökök mínusz 1 és 3. A parabola felfelé nyílik: u kisebb, mint mínusz 1, vagy u nagyobb, mint 3.', show: sor('green', '1', `(u + 1)(u − 3) &gt; 0   ⟶   u &lt; −1   vagy   u &gt; 3`) },
      { say: 'Az u kisebb, mint mínusz 1 ág kiesik, mert u pozitív.', show: ELVET(`${H(3, 'x')} &lt; −1:   lehetetlen, mert ${H(3, 'x')} &gt; 0`) },
      { say: 'Marad a 3 az x-ediken nagyobb, mint 3, vagyis x nagyobb, mint 1.', show: sor('purple', '2', `${H(3, 'x')} &gt; ${H(3, 1)}   ⟶   x &gt; 1`) },
      { say: 'Ellenőrzés x egyenlő 2-vel: 81 mínusz 18 mínusz 3, az 60, pozitív. x egyenlő 0-val: 1 mínusz 2 mínusz 3, az mínusz 4, valóban nem jó.', show: [valasz('<b>x &gt; 1</b>'), ELL('x = 2 → 60 &gt; 0 ✓;   x = 0 → −4, nem megoldás ✓')] },
      { say: 'A szabály: az u-ra kapott intervallumot mindig metszd az u nagyobb, mint 0 feltétellel!', show: jegyzet('Az u-ra kapott megoldást metszd az u &gt; 0 feltétellel!') },
    ] },
    // 13
    { kicker: 'Paraméter', title: 'Hány megoldás van?', steps: [
      { say: 'Végül egy paraméteres kérdés: hány megoldása van a 9 az x-ediken mínusz 4-szer 3 az x-ediken plusz p egyenlő 0 egyenletnek, p értékétől függően?',
        show: [{ ...A.abra('pa', PARAM, 'az u négyzet mínusz 4u grafikonja u nagyobb mint nulla esetén, és vízszintes egyenesek'), bal: true, w: 640 }, sor('blue', '?', `${H(9, 'x')} − 4 · ${H(3, 'x')} + p = 0`)] },
      { say: 'u egyenlő 3 az x-ediken: u négyzet mínusz 4u egyenlő mínusz p. Minden pozitív u-hoz pontosan egy x tartozik. Tehát annyi megoldás van, ahányszor a mínusz p magasságú egyenes metszi a görbe u nagyobb, mint 0 részét.', show: sor('blue', '1', `${N('u')} − 4u = −p,   u &gt; 0   ⟶   ahány pozitív u, annyi x`) },
      { say: 'Ha p egyenlő 2, az egyenes kétszer metszi a görbét: két megoldás. Ez így van, ha p 0 és 4 között van.', show: [cs('pa', { mutat: ['p2'] }), sor('green', '2', '0 &lt; p &lt; 4:   <b>két</b> megoldás')] },
      { say: 'Ha p egyenlő 4, az egyenes érinti a görbe alját: egyetlen u, a 2. Ha p negatív vagy nulla, az egyenes csak egyszer metszi a pozitív részt.', show: [cs('pa', { mutat: ['p4', 'pn'] }), sor('amber', '3', 'p = 4   vagy   p ≤ 0:   <b>egy</b> megoldás')] },
      { say: 'Ha p nagyobb, mint 4, az egyenes a görbe alja alatt halad: nincs megoldás.', show: [cs('pa', { mutat: ['p5'] }), sor('red', '4', 'p &gt; 4:   <b>nincs</b> megoldás')] },
      { say: 'Algebrával ugyanez: két különböző pozitív gyökhöz a diszkrimináns pozitív, és a gyökök összege és szorzata is pozitív. Itt 16 mínusz 4p nagyobb 0-nál, 4 pozitív, p pozitív: 0 kisebb p kisebb 4.', show: jegyzet('Két pozitív gyök:  D &gt; 0,  u₁ + u₂ &gt; 0,  u₁u₂ &gt; 0') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a negatív u nem kerül elvetésre. A 2 az x-ediken egyenlő mínusz 1-ből nem lesz semmilyen x.', show: sor('red', '1', `u = ${H(2, 'x')} = −1   ⟶   nincs x – vesd el, és írd le, miért!`) },
      { say: 'A második: az eltolt kitevő. A 3 az x plusz egyediken nem u, hanem 3u.', show: sor('red', '2', `${H(3, 'x + 1')} = 3u,   ${H(4, 'x + 1')} = 4${N('u')}`) },
      { say: 'A harmadik: 1-nél kisebb alapnál elfelejted megfordítani a relációt.', show: sor('red', '3', `${H(`(${T('1', '2')})`, 'u')} &gt; ${H(`(${T('1', '2')})`, 'v')}   ⟹   u <b>&lt;</b> v`) },
      { say: 'A negyedik: logaritmálásnál a szorzat. Az lg 5-ször 2 az x-ediken az lg 5 plusz x-szer lg 2, nem 5x-szer lg 2.', show: sor('red', '4', `lg(5 · ${H(2, 'x')}) = lg 5 + x · lg 2,   nem 5x · lg 2`) },
      { say: 'Az ötödik: egyenlőtlenségnél negatív számmal osztasz, és nem fordítod meg a relációt. Az lg 0,5 is negatív!', show: sor('red', '5', 'lg 0,5 &lt; 0:   ha ezzel osztasz, a reláció megfordul!') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg: 25 az x-ediken mínusz 6-szor 5 az x-ediken plusz 5 egyenlő 0; és 0,2 az x mínusz 2-ediken nagyobb vagy egyenlő 25. Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Oldd meg a valós számok halmazán!\na)  ${H(25, 'x')} − 6 · ${H(5, 'x')} + 5 = 0          b)  ${H('0,2', 'x − 2')} ≥ 25` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben u egyenlő 5 az x-ediken: u négyzet mínusz 6u plusz 5 egyenlő 0. A gyökök 1 és 5, mindkettő pozitív. x egyenlő 0 vagy x egyenlő 1.', show: sor('blue', 'a', `${N('u')} − 6u + 5 = 0   ⟶   u = 1  vagy  u = 5   ⟶   x = 0  vagy  x = 1`) },
      { say: 'A b) részben 0,2 az 5 a mínusz elsőn, 25 az 5 a négyzeten. 5 a 2 mínusz x-ediken nagyobb vagy egyenlő 5 a négyzeten. Az alap 5, a reláció marad: 2 mínusz x legalább 2, tehát x legfeljebb 0.', show: sor('purple', 'b', `${H(5, '−(x − 2)')} ≥ ${H(5, 2)}   ⟶   2 − x ≥ 2   ⟶   x ≤ 0`) },
      { say: 'Ellenőrzés: az a) részben 1 mínusz 6 plusz 5 és 25 mínusz 30 plusz 5 is 0. A b) részben x egyenlő 0-nál 0,2 a mínusz másodikon pont 25.', show: ELL(`a) x = 0: 1 − 6 + 5 = 0,  x = 1: 25 − 30 + 5 = 0;   b) x = 0: ${H('0,2', '−2')} = 25 ✓`) },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha a hatvány négyzete is szerepel: u egyenlő a az x-ediken, u pozitív, és a negatív gyököt elvetjük.', show: sor('blue', '1', `u = ${H('a', 'x')} &gt; 0   –   a nem pozitív u-t elvetjük`) },
      { say: 'Reciprokos alaknál u-val szorzunk, homogén alaknál az egyik hatvánnyal osztunk.', show: sor('green', '2', `reciprokos: · u        homogén: : ${H('b', '2x')}`) },
      { say: 'Különböző alapoknál mindkét oldal logaritmusát vesszük.', show: sor('purple', '3', `${H('a', 'f(x)')} = ${H('b', 'g(x)')}   ⟶   f(x) · lg a = g(x) · lg b`) },
      { say: 'Egyenlőtlenségnél 1-nél kisebb alapnál a reláció megfordul. Paraméternél pedig: hány pozitív u-gyök van?', show: sor('amber', '4', 'alap &lt; 1: a reláció fordul      paraméter: hány pozitív u van?') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
