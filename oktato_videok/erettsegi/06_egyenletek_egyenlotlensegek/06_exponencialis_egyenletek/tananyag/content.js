// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6 Exponenciális egyenletek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/06-exponencialis-egyenletek (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
// A hatványazonosságokat a 4.1, a logaritmust a 4.3 tanítja; a képletes modelleket (népesség, baktérium, légnyomás) a 4.3 feladatmegoldó
// dolgozta fel – itt csak visszautalunk rájuk. A grafikon saját svg: ../abrak66.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { grafikon } = require('../abrak66');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const T = tort;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const LILA = { tone: 'purple' }, LILAUJ = { uj: true, tone: 'purple' };   // a második rész sorai

// 2^x grafikonja: y = 8 egyenes (metszéspont x = 3), y = −4 egyenes (nincs metszéspont)
const GRAF = grafikon({ from: -3.2, to: 4.4, lo: -6, hi: 17, w: 640, h: 560, xjel: [1, 2, 3], yjel: [8, 16, -4],
  gorbek: [{ k: 'g', f: (x) => 2 ** x, tone: 'purple', cimke: 'y = 2' + A.fel('x', 34), cx: 3.55, cdx: -78, cdy: 0, lathato: true }],
  vonalak: [{ k: 'b8', y: 8, tone: 'green', cimke: 'y = 8' }, { k: 'bn', y: -4, tone: 'red', cimke: 'y = −4' }],
  pontok: [{ k: 'm8', x: 3, y: 8, tone: 'green', cimke: 'x = 3', dx: -60, dy: -30 }] });

module.exports = {
  id: 'erettsegi_6_6_exponencialis_egyenletek',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Exponenciális egyenletek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma olyan egyenletekről lesz szó, ahol az ismeretlen a kitevőben bújik meg.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy üvegben a baktériumok száma percenként megduplázódik, és pontosan 60 perc alatt telik meg az üveg. Hányadik percben volt félig?',
      show: [{ t: 'emoji', e: '🦠', at: 0.15 }, { t: 'iras', text: '60 perc → tele', at: 0.45 }, { t: 'iras', text: 'félig: ? perc', at: 0.75 }] },
    { say: 'Ugye, hogy nem a 30.? A választ a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi az exponenciális egyenlet, mikor nincs megoldása, hogyan hozzuk közös alapra, mikor kell kiemelni, és mikor jön a logaritmus.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Ismeretlen a kitevőben', szo: 'mi az exponenciális' },
        { html: 'Mikor nincs megoldás?', szo: 'nincs megoldása' },
        { html: 'Közös alapra hozás', szo: 'közös alapra' },
        { html: 'Kiemelés', szo: 'kiemelni' },
        { html: 'Logaritmussal', szo: 'logaritmus' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.6', title: 'Exponenciális egyenletek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az exponenciális egyenlet szinte minden érettségi feladatsorban ott van, a 13-ból 11-ben.', show: kiemelt('blue', 'Szinte minden feladatsorban', '13 középszintű feladatsorból <b>11</b>-ben szerepelt.') },
      { say: 'Az első részben egy rövid egyenlet, 2-3 pontért. Ilyenkor általában közös alapra kell hozni.', show: sor('green', '1', `I. rész: rövid egyenlet, pl. ${H(4, 'x')} = ${H(8, 'x − 1')} – 2–3 pont`) },
      { say: 'A második részben egy szöveges folyamat: növekedés, csökkenés, bomlás. Ha az időt kérdezik, az ismeretlen a kitevőbe kerül. Ez 5-7 pont.', show: sor('purple', '2', 'II. rész: növekedés, bomlás – „mikor?” – 5–7 pont') },
      { say: 'Az alapokat már ismered: a hatványozás azonosságait a 4.1-es, a logaritmust a 4.3-as videóban láttad.', show: sor('indigo', '🔗', 'hatványazonosságok: 4.1      logaritmus: 4.3') },
      { say: 'Ma ezeket rakjuk össze egy biztos módszerré.', show: jegyzet('Három módszer: közös alap, kiemelés, logaritmus.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi az exponenciális egyenlet?', steps: [
      { say: 'Kezdjük egy kérdéssel: a 2-nek hányadik hatványa a 32? Itt az alap és az eredmény megvan, a kitevő hiányzik.',
        show: [{ ...A.abra('ak', A.aker('2', '5', '32', 'kitevo', { cimke: true, sz: 460 }), '2 a kérdőjeladikon egyenlő 32'), bal: true, w: 480 }, sor('blue', '?', `${H(2, 'x')} = 32`)] },
      { say: 'Ugye, hogy tudod? 2, 4, 8, 16, 32: ez a 2 ötödik hatványa. A 32 helyére 2 az ötödikent írunk, és már látszik is: x egyenlő 5.', show: [cs('ak', { rejt: ['q'], mutat: ['v'] }), lev(H(2, 'x'), H(2, 5), `32 = ${H(2, 5)}`), lev('x', '5')] },
      { say: 'Az ilyen egyenletet, ahol az ismeretlen a kitevőben van, exponenciális egyenletnek hívjuk.', show: kiemelt('blue', 'Exponenciális egyenlet', `Az ismeretlen a hatvány <b>kitevőjében</b> van. Alapalak:   ${H('a', 'x')} = b,   a &gt; 0,  a ≠ 1`) },
      { say: 'Ne keverd össze a másodfokú egyenlettel! Az x a négyzeten egyenlő 9-ben az x az alapban van. Ott gyököt vonunk.', show: sor('amber', '!', `${H('x', 2)} = 9:  x az <b>alapban</b>      ${H(2, 'x')} = 9:  x a <b>kitevőben</b>`) },
      { say: 'És az ellenőrzés itt is kötelező: 2 az ötödiken tényleg 32.', show: ELL(`x = 5 → ${H(2, 5)} = 32 ✓`) },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Két tulajdonság, amire minden épül', steps: [
      { say: 'Nézzük meg a 2 az x-ediken függvény grafikonját! Két dolgot figyelj meg rajta.',
        show: [{ ...A.abra('gr', GRAF, 'a 2 az x-ediken függvény grafikonja'), bal: true, w: 640 }, sor('purple', '📈', `y = ${H(2, 'x')}`)] },
      { say: 'Az első: a görbe mindig az x tengely fölött halad. A 2 bármelyik hatványa pozitív, soha nem nulla és soha nem negatív.', show: sor('blue', '1', `${H('a', 'x')} &gt; 0   minden x-re`) },
      { say: 'A második: a görbe végig emelkedik. Ezért minden pozitív értéket pontosan egyszer vesz fel. Az y egyenlő 8 egyenest egyetlen pontban metszi, az x egyenlő 3-nál.',
        show: [cs('gr', { mutat: ['b8', 'm8'] }), sor('green', '2', `${H(2, 'x')} = 8   ⟶   csak x = 3`)] },
      { say: 'Ebből jön a legfontosabb szabály: ha két hatvány alapja ugyanaz, és egyenlők, akkor a kitevőjük is egyenlő.', show: eredmeny(`${H('a', 'u')} = ${H('a', 'v')}   ⟹   u = v`) },
      { say: 'Az y egyenlő mínusz 4 egyenest viszont a görbe sehol nem metszi. Ezt a következő dián nézzük meg.', show: [cs('gr', { mutat: ['bn'] }), sor('red', '✗', `${H(2, 'x')} = −4:   nincs metszéspont`)] },
    ] },
    // 5
    { kicker: 'Alapok', title: 'Mikor nincs megoldás?', steps: [
      { say: 'Mivel a hatvány mindig pozitív, a 2 az x-ediken egyenlő mínusz 4 egyenletnek nincs megoldása. Nem kell számolni, azonnal látszik!', show: sor('red', '∅', `${H(2, 'x')} = −4:   nincs megoldás, mert ${H(2, 'x')} &gt; 0`) },
      { say: 'Ugyanígy a nulla sem jöhet ki. Nézzük ezt: 5 az x-ediken plusz 7 egyenlő 2. Kivonunk 7-et: 5 az x-ediken egyenlő mínusz 5. Ennek sincs megoldása.', show: [lev(`${H(5, 'x')} + 7`, '2', '− 7'), lev(H(5, 'x'), '−5', 'nincs megoldás')] },
      { say: 'Ha b pozitív, akkor pontosan egy megoldás van. Ha b nulla vagy negatív, akkor egy sincs.', show: kiemelt('blue', 'Hány megoldás van?', '<span>a<sup>x</sup> = b</span>          b &gt; 0:  pontosan <b>egy</b> megoldás          b ≤ 0:  <b>nincs</b> megoldás') },
      { say: 'De vigyázz! A mínusz 2 az x-ediken egyenlő mínusz 8 egyenletnek van megoldása. Itt a mínusz a hatvány előtt áll. Szorzunk mínusz 1-gyel: 2 az x-ediken egyenlő 8, vagyis 2 a harmadikon.', show: [lev(`−${H(2, 'x')}`, '−8', '· (−1)', LILA), lev(H(2, 'x'), '8', `8 = ${H(2, 3)}`, LILA), lev(H(2, 'x'), H(2, 3), null, LILA)] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 3.', show: [indok(ALAPOK), lev('x', '3', null, LILA)] },
      { say: 'És miért nem lehet az alap 1? Mert az 1 minden hatványa 1. Az 1 a harmadikon és az 1 a hetediken is 1, mégsem egyenlő a 3 és a 7.', show: jegyzet(`Az alap nem lehet 1:   ${H(1, 3)} = ${H(1, 7)}, de 3 ≠ 7.`) },
    ] },
    // 6
    { kicker: '1. módszer', title: 'Közös alapra hozás', steps: [
      { say: 'Az első módszer a leggyakoribb. Írj át minden számot ugyanannak a kis számnak a hatványára! Aztán a kitevők egyenlők.', show: kiemelt('blue', 'Közös alapra hozás', `1. minden hatványt ugyanarra az alapra írsz   2. ${H('a', 'u')} = ${H('a', 'v')}   3. u = v`) },
      { say: 'Példa: 9 az x plusz egyediken egyenlő 27 az x-ediken. A 9 és a 27 is a 3 hatványa: a 9 a 3 négyzete, a 27 a 3 köbe.', show: [lev(H(9, 'x + 1'), H(27, 'x'), `9 = ${H(3, 2)},   27 = ${H(3, 3)}`), lev(H(`(${H(3, 2)})`, 'x + 1'), H(`(${H(3, 3)})`, 'x'), 'a kitevőket szorozzuk')] },
      { say: 'Hatvány hatványozásánál a kitevők összeszorzódnak. Bal oldalon 3 a 2x plusz 2-ediken, jobb oldalon 3 a 3x-ediken. Figyelj a zárójelre: a 2 az egész x plusz 1-et szorozza!',
        show: lev(H(3, '2x + 2'), H(3, '3x')) },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 2x plusz 2 egyenlő 3x. Kivonunk 2x-et: 2 egyenlő x.', show: [indok(ALAPOK), lev('2x + 2', '3x', '− 2x'), lev('2', 'x')] },
      { say: 'Ellenőrzés: 9 a harmadikon 729, és 27 a négyzeten is 729.', show: [valasz('x = <b>2</b>'), ELL(`x = 2 → bal oldal: ${H(9, 3)} = 729, jobb oldal: ${H(27, 2)} = 729 ✓`)] },
    ] },
    // 7
    { kicker: '1. módszer', title: 'Tört az alapban', steps: [
      { say: 'A törtek és a gyökök is felírhatók hatványként. Az egy per a az a a mínusz elsőn, a négyzetgyök a pedig a az egyketteden.',
        show: kiemelt('purple', 'Ezt tudd fejből', `${T('1', H('a', 'n'))} = ${H('a', '−n')}        √a = ${H('a', '1/2')}        1 = ${H('a', 0)}`) },
      { say: 'Első példa: egy negyed az x-ediken egyenlő 32. Az egy negyed 2 a mínusz másodikon, a 32 pedig 2 az ötödiken. A bal oldalon a kitevőket összeszorozzuk: 2 a mínusz 2x-ediken egyenlő 2 az ötödiken.',
        show: [lev(H(`(${T('1', '4')})`, 'x'), '32', `${T('1', '4')} = ${H(2, '−2')},   32 = ${H(2, 5)}`), lev(H(2, '−2x'), H(2, 5))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: mínusz 2x egyenlő 5. Osztunk mínusz 2-vel: x egyenlő mínusz két és fél.', show: [indok(ALAPOK), lev('−2x', '5', ': (−2)'), lev('x', '−2,5')] },
      { say: 'Ellenőrzés: egy negyed a mínusz két és feledik hatványon az 4 a két és feledik, az 16-szor 2, vagyis 32.', show: ELL(`x = −2,5 → ${H(4, '2,5')} = 16 · 2 = 32 ✓`) },
    ] },
    // 8
    { kicker: '1. módszer', title: 'Gyök a jobb oldalon', steps: [
      { say: 'Második példa: 2 a 3x mínusz 1-ediken egyenlő gyök 2. A gyök 2 az 2 az egyketteden.',
        show: [lev(H(2, '3x − 1'), '√2', `√2 = ${H(2, '1/2')}`), lev(H(2, '3x − 1'), H(2, '1/2'))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 3x mínusz 1 egyenlő 0,5. Hozzáadunk 1-et: 3x egyenlő 1,5. Osztunk 3-mal: x egyenlő 0,5, vagyis egy ketted.', show: [indok(ALAPOK), lev('3x − 1', '0,5', '+ 1'), lev('3x', '1,5', ': 3'), lev('x', '0,5')] },
      { say: 'Ellenőrzés: 3-szor 0,5 mínusz 1 az 0,5, és 2 a 0,5-ediken valóban gyök 2.', show: ELL(`x = 0,5 → ${H(2, '0,5')} = √2 ✓`) },
    ] },
    // 9
    { kicker: '1. módszer', title: 'Az 1 is hatvány', steps: [
      { say: 'Harmadik példa: 7 az x négyzet mínusz 4-ediken egyenlő 1. Az 1 bármely pozitív szám nulladik hatványa, így 7 a nulladikon is.', show: [lev(H(7, 'x² − 4'), '1', `1 = ${H(7, 0)}`), lev(H(7, 'x² − 4'), H(7, 0))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x négyzet mínusz 4 egyenlő 0. Hozzáadunk 4-et: x négyzet egyenlő 4.',
        show: [indok(ALAPOK), lev('x² − 4', '0', '+ 4'), lev('x²', '4', '√')] },
      { say: 'Két szám négyzete 4: a 2 és a mínusz 2.', show: [lev(X1, '2'), lev(X2, '−2')] },
      { say: 'Az ellenőrzés mindkettőre: a 7 kitevője 0, és 7 a nulladikon 1. Itt két megoldás is van, mert a kitevő másodfokú.', show: ELL(`x = ±2 → ${H(7, 0)} = 1 ✓`) },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg: 5 a 2x mínusz 1-ediken egyenlő 125; 3 az x-ediken egyenlő egy huszonheted; és 4 az x-ediken egyenlő 2 az x plusz 3-adikon. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `Oldd meg a valós számok halmazán!\na)  ${H(5, '2x − 1')} = 125          b)  ${H(3, 'x')} = ${T('1', '27')}          c)  ${H(4, 'x')} = ${H(2, 'x + 3')}` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a 125 az 5 a harmadikon. Így 5 a 2x mínusz 1-ediken egyenlő 5 a harmadikon.', show: [lev(H(5, '2x − 1'), '125', `125 = ${H(5, 3)}`), lev(H(5, '2x − 1'), H(5, 3))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 2x mínusz 1 egyenlő 3. Hozzáadunk 1-et, 2x egyenlő 4, osztunk 2-vel, x egyenlő 2.', show: [indok(ALAPOK), lev('2x − 1', '3', '+ 1'), lev('2x', '4', ': 2'), lev('x', '2')] },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1. b) és c)', steps: [
      { say: 'A b) részben az egy huszonheted 3 a mínusz harmadikon. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő mínusz 3.', show: [lev(H(3, 'x'), T('1', '27'), `${T('1', '27')} = ${H(3, '−3')}`), lev(H(3, 'x'), H(3, '−3'), 'a kitevők is megegyeznek'), lev('x', '−3')] },
      { say: 'A c) részben a 4 az x-ediken 2 a 2x-ediken. A jobb oldal is a 2 hatványa.', show: [lev(H(4, 'x'), H(2, 'x + 3'), `4 = ${H(2, 2)}`, LILAUJ), lev(H(2, '2x'), H(2, 'x + 3'), null, LILA)] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: 2x egyenlő x plusz 3. Kivonunk x-et: x egyenlő 3.', show: [indok(ALAPOK), lev('2x', 'x + 3', '− x', LILA), lev('x', '3', null, LILA)] },
      { say: 'Ellenőrzés a c) részre: 4 a harmadikon 64, és 2 a hatodikon is 64.', show: ELL(`c) x = 3 → ${H(4, 3)} = 64,   ${H(2, 6)} = 64 ✓`) },
    ] },
    // 12
    { kicker: '2. módszer', title: 'Kiemelés: ha összeg van', steps: [
      { say: 'Mi van, ha összeg áll az egyenletben? Például: 3 az x plusz egyediken, plusz 3 az x-ediken, egyenlő 36.', show: lev(`${H(3, 'x + 1')} + ${H(3, 'x')}`, '36', `${H(3, 'x + 1')} = 3 · ${H(3, 'x')}`) },
      { say: 'Itt nem hagyhatjuk el az alapot, mert a bal oldal nem egyetlen hatvány. A trükk: bontsuk szét a kitevőt! 3 az x plusz egyediken az 3-szor 3 az x-ediken.', show: lev(`3 · ${H(3, 'x')} + ${H(3, 'x')}`, '36', `${H(3, 'x')} kiemelése`) },
      { say: 'Most kiemeljük a 3 az x-edikent. A zárójelben 3 plusz 1, az 4.', show: [lev(`${H(3, 'x')} · (3 + 1)`, '36', 'összevonás'), lev(`4 · ${H(3, 'x')}`, '36', ': 4')] },
      { say: 'Osztunk 4-gyel: 3 az x-ediken egyenlő 9, és ez már közös alapra hozható: a 9 az 3 a négyzeten.', show: [lev(H(3, 'x'), '9', `9 = ${H(3, 2)}`), lev(H(3, 'x'), H(3, 2))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 2.', show: [indok(ALAPOK), lev('x', '2')] },
    ] },
    // 13
    { kicker: '2. módszer', title: 'Kiemelés: ellenőrzés és recept', steps: [
      { say: 'Ellenőrzés: 3 a harmadikon 27, plusz 3 a négyzeten 9, az 36.', show: [valasz('x = <b>2</b>'), ELL(`x = 2 → ${H(3, 3)} + ${H(3, 2)} = 27 + 9 = 36 ✓`)] },
      { say: 'A recept tehát: bontsd szét a kitevőt, emeld ki a közös hatványt, oszd el a zárójel értékével.', show: telj(kiemelt('purple', 'Kiemelés', `1. ${H('a', 'x + k')} = ${H('a', 'x')} · ${H('a', 'k')}   2. kiemelés   3. osztás a zárójel értékével   4. ${H('a', 'x')} = c`)) },
    ] },
    // 14
    { kicker: '2. módszer', title: 'A legkisebb kitevőt emeld ki!', steps: [
      { say: 'Egy nehezebb: 2 az x plusz egyediken, mínusz 2 az x mínusz 2-ediken, egyenlő 28.', show: sor('blue', '?', `${H(2, 'x + 1')} − ${H(2, 'x − 2')} = 28`) },
      { say: 'Ha 2 az x-edikent emelném ki, a zárójelbe 2 mínusz egy negyed kerülne. Törtekkel számolni lassú.', show: sor('amber', '!', `${H(2, 'x')} · (2 − ${T('1', '4')}) = 28   – törtekkel nehezebb`) },
      { say: 'Ügyesebb, ha a legkisebb kitevőjű tagot emeled ki: 2 az x mínusz 2-edikent. A 2 az x plusz egyediken ennek a 2 a harmadikon-szorosa, vagyis 8-szorosa. A zárójelben 8 mínusz 1, az 7.', show: [lev(`${H(2, 'x − 2')} · (${H(2, 3)} − 1)`, '28', 'összevonás'), lev(`7 · ${H(2, 'x − 2')}`, '28', ': 7')] },
      { say: 'Osztunk 7-tel: 2 az x mínusz 2-ediken egyenlő 4, vagyis 2 a négyzeten.', show: [lev(H(2, 'x − 2'), '4', `4 = ${H(2, 2)}`), lev(H(2, 'x − 2'), H(2, 2))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x mínusz 2 egyenlő 2. Hozzáadunk 2-t: x egyenlő 4.', show: [indok(ALAPOK), lev('x − 2', '2', '+ 2'), lev('x', '4')] },
      { say: 'Ellenőrzés: 2 az ötödiken 32, mínusz 2 a négyzeten 4, az 28.', show: valasz(`x = <b>4</b>      (ellenőrzés: ${H(2, 5)} − ${H(2, 2)} = 32 − 4 = 28 ✓)`) },
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a baktériumos üveg', steps: [
      { say: 'És itt a videó eleji kérdés! Az üvegben a baktériumok száma percenként duplázódik, és 60 perc alatt telik meg. Mikor volt félig?', show: sor('blue', '❓', '60 perc alatt tele   –   mikor volt félig?') },
      { say: 'Ha kezdetben N baktérium volt, t perc múlva N-szer 2 a t-ediken lesz. A teli üvegben N-szer 2 a hatvanadikon van.', show: sor('blue', '•', `t perc múlva:  N · ${H(2, 't')}      tele:  N · ${H(2, 60)}`) },
      { say: 'Félig akkor van, amikor ennek a fele van benne. N-nel egyszerűsítünk, és a fél az 2 a mínusz elsőn. A jobb oldalon a kitevőket összeadjuk: 2 az ötvenkilencediken marad.', show: [lev(`N · ${H(2, 't')}`, `${T('1', '2')} · N · ${H(2, 60)}`, ': N'), lev(H(2, 't'), `${T('1', '2')} · ${H(2, 60)}`, `${T('1', '2')} = ${H(2, '−1')}`), lev(H(2, 't'), H(2, 59))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: t egyenlő 59. Az 59. percben volt félig!', show: [indok(ALAPOK), lev('t', '59'), valasz('az <b>59.</b> percben volt félig')] },
      { say: 'Hiszen egy perc alatt duplázódik: ha az 59. percben félig van, egy perc múlva tele lesz. Aki 30-at mondott, az egyenletes növekedésre gondolt.', show: jegyzet('Duplázódásnál a fél az utolsó előtti lépés – nem a félidő!') },
    ] },
    // 16
    { kicker: '3. módszer', title: 'Ha nincs közös alap: logaritmus', steps: [
      { say: 'Mi a helyzet, ha nincs közös alap? Például 5 az x-ediken egyenlő 40. A 40 nem egész kitevőjű hatványa az 5-nek.', show: lev(H(5, 'x'), '40', 'mindkét oldal lg-ja') },
      { say: 'Ilyenkor vesszük mindkét oldal tízes alapú logaritmusát. A 4.3-as videóban láttad: a hatvány logaritmusánál a kitevő lejön szorzónak.', show: [lev(`lg ${H(5, 'x')}`, 'lg 40', 'a kitevő lejön szorzónak'), lev('x · lg 5', 'lg 40', ': lg 5')] },
      { say: 'Osztunk lg 5-tel: x egyenlő lg 40 per lg 5. Ez a pontos megoldás. Számológéppel kb. 2,29.', show: [lev('x', T('lg 40', 'lg 5')), lev('x', '2,29', null, { jel: '≈' })] },
      { say: 'Ugyanezt definícióval is felírhatod: x egyenlő 5-ös alapú logaritmus 40. Az érettségin mindkét alak jó.', show: eredmeny(`${H('a', 'x')} = b   ⟹   x = ${T('lg b', 'lg a')} = log<sub>a</sub> b`) },
      { say: 'Ellenőrzés: 5 a 2,29-ediken kb. 39,9, a kerekítés miatt nem pontosan 40. Ez rendben van.', show: ELL(`x ≈ 2,29 → ${H(5, '2,29')} ≈ 39,9 ≈ 40 ✓`) },
      { say: 'Két szabály a számológéphez: lg 40 per lg 5, nem lg 40 per 5! És csak a legvégén kerekíts.', show: jegyzet(`${T('lg 40', 'lg 5')} ≠ lg ${T('40', '5')}      Kerekíts csak a legvégén!`) },
    ] },
    // 17
    { kicker: 'Módszerek együtt', title: 'Kiemelés, aztán logaritmus', steps: [
      { say: 'A módszerek kombinálhatók. Oldjuk meg: 4-szer 3 az x-ediken, mínusz 3 az x mínusz egyediken, egyenlő 22.', show: lev(`4 · ${H(3, 'x')} − ${H(3, 'x − 1')}`, '22', `${H(3, 'x')} = 3 · ${H(3, 'x − 1')}`) },
      { say: 'Először kiemelés, a legkisebb kitevővel: 3 az x mínusz egyediken. A 3 az x-ediken ennek háromszorosa, így a zárójelben 4-szer 3 mínusz 1, az 11.', show: [lev(`${H(3, 'x − 1')} · (4 · 3 − 1)`, '22', 'összevonás'), lev(`11 · ${H(3, 'x − 1')}`, '22', ': 11')] },
      { say: 'Osztunk 11-gyel: 3 az x mínusz egyediken egyenlő 2. A 2 nem egész kitevőjű hatványa a 3-nak, tehát jön a logaritmus.', show: [lev(H(3, 'x − 1'), '2', 'mindkét oldal lg-ja'), lev('(x − 1) · lg 3', 'lg 2', ': lg 3')] },
      { say: 'Az x mínusz 1 egyenlő lg 2 per lg 3, az kb. 0,63. Hozzáadunk 1-et: x kb. 1,63.', show: [lev('x − 1', T('lg 2', 'lg 3'), '≈ 0,63,   + 1'), lev('x', '1,63', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: x egyenlő 1,63-nál a 3 az x-ediken kb. 6, a 3 az x mínusz egyediken kb. 2. 4-szer 6 mínusz 2, az 22.', show: [valasz(`x = 1 + ${T('lg 2', 'lg 3')} ≈ <b>1,63</b>`), ELL(`x ≈ 1,63 → 4 · 6 − 2 = 22 ✓`)] },
    ] },
    // 18
    { kicker: 'Szöveges feladatok', title: 'Ha az időt kérdezik', steps: [
      { say: 'A második részben a képlet általában ilyen: kezdőérték szorozva a szorzó t-edik hatványával. Ha az időt kérdezik, ez exponenciális egyenlet.', show: kiemelt('blue', 'Exponenciális folyamat', `N(t) = ${H('N₀ · q', 't')}      q &gt; 1: növekedés      0 &lt; q &lt; 1: csökkenés, bomlás`) },
      { say: 'Egy példa: a jód-131 felezési ideje 8 nap. Hány nap alatt csökken a mennyisége a tizenhatodára?', show: sor('blue', '?', 'felezési idő: 8 nap   –   mikor lesz az eredeti <b>1/16</b> része?') },
      { say: 'A t nap alatt a mennyiség egy ketted a t per 8-adikon-szorosára csökken. Ez legyen egy tizenhatod, vagyis egy ketted a negyediken.',
        show: [lev(H(`(${T('1', '2')})`, 't/8'), T('1', '16'), `${T('1', '16')} = ${H(`(${T('1', '2')})`, 4)}`), lev(H(`(${T('1', '2')})`, 't/8'), H(`(${T('1', '2')})`, 4))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: t per 8 egyenlő 4. Szorzunk 8-cal: t egyenlő 32 nap.', show: [indok(ALAPOK), lev('t/8', '4', '· 8'), lev('t', '32', 'nap')] },
      { say: 'A recept: osztás a kezdőértékkel, közös alap vagy logaritmus, és a végén a kérdés újraolvasása: hány év, melyik évben, legalább hány egész?', show: sor('purple', '•', 'osztás N₀-lal  ⟶  közös alap vagy lg  ⟶  kerekítés a kérdés szerint') },
      { say: 'Ha az eredmény 15,9 év, és a kérdés az, hogy hány egész év múlva éri el, akkor a válasz 16. A népességes, a baktériumos és a légnyomásos képletet a 4.3-as feladatmegoldó videóban már végigszámoltuk.',
        show: jegyzet('„Legalább hány egész év?” ⟶ felfelé kerekíts!   Képletes feladatok: 4.3 feladatmegoldó videó.') },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: összegnél nem szabad elhagyni az alapot. A 3 az x plusz egyediken plusz 3 az x-ediken nem 3 a 2x plusz egyediken.', show: sor('red', '1', `${H(3, 'x + 1')} + ${H(3, 'x')} ≠ ${H(3, '2x + 1')}   –   összegnél kiemelés kell!`) },
      { say: 'A második: 2 az x-ediken plusz 2 az x-ediken nem 4 az x-ediken, hanem kétszer 2 az x-ediken, vagyis 2 az x plusz egyediken.', show: sor('red', '2', `${H(2, 'x')} + ${H(2, 'x')} = 2 · ${H(2, 'x')} = ${H(2, 'x + 1')},   nem ${H(4, 'x')}`) },
      { say: 'A harmadik: a negatív jobb oldal. A 2 az x-ediken egyenlő mínusz 4-re nem keresünk logaritmust: nincs megoldás.', show: sor('red', '3', `${H(2, 'x')} = −4:   nincs megoldás – ne keress logaritmust!`) },
      { say: 'A negyedik: a számológépbe lg b per lg a kell, nem lg b per a.', show: sor('red', '4', `x = ${T('lg b', 'lg a')},   nem lg ${T('b', 'a')}`) },
      { say: 'Az ötödik: a zárójel a hatvány hatványánál. 8 az x mínusz egyediken az 2 a 3x mínusz 3-adikon, nem 2 a 3x mínusz 1-ediken.', show: sor('red', '5', `${H(8, 'x − 1')} = ${H(2, '3(x − 1)')} = ${H(2, '3x − 3')}`) },
      { say: 'És a végén mindig ellenőrizz behelyettesítéssel!', show: jegyzet('Ellenőrzés behelyettesítéssel: az érettségin pontot ér!') },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Oldd meg: 2 az x plusz 3-adikon mínusz 2 az x-ediken egyenlő 56; 7 az x-ediken egyenlő 30, két tizedesjegyre kerekítve; és 4 az x-ediken plusz 16 egyenlő 0. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Oldd meg a valós számok halmazán!\na)  ${H(2, 'x + 3')} − ${H(2, 'x')} = 56          b)  ${H(7, 'x')} = 30          c)  ${H(4, 'x')} + 16 = 0` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2. a) megoldás', steps: [
      { say: 'Az a) részben a 2 az x plusz 3-adikon az 8-szor 2 az x-ediken. Kiemeljük a 2 az x-edikent: a zárójelben 8 mínusz 1, az 7.', show: [lev(`${H(2, 'x + 3')} − ${H(2, 'x')}`, '56', `${H(2, 'x + 3')} = 8 · ${H(2, 'x')}`), lev(`${H(2, 'x')} · (8 − 1)`, '56', 'összevonás'), lev(`7 · ${H(2, 'x')}`, '56', ': 7')] },
      { say: 'Osztunk 7-tel: 2 az x-ediken egyenlő 8, vagyis 2 a harmadikon.', show: [lev(H(2, 'x'), '8', `8 = ${H(2, 3)}`), lev(H(2, 'x'), H(2, 3))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 3.', show: [indok(ALAPOK), lev('x', '3')] },
      { say: 'Ellenőrzés: 2 a hatodikon 64, mínusz 2 a harmadikon 8, az 56.', show: ELL(`x = 3 → ${H(2, 6)} − ${H(2, 3)} = 64 − 8 = 56 ✓`) },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2. b) és c) megoldás', steps: [
      { say: 'A b) részben nincs közös alap, vesszük mindkét oldal logaritmusát: x-szer lg 7 egyenlő lg 30.', show: [lev(H(7, 'x'), '30', 'mindkét oldal lg-ja'), lev('x · lg 7', 'lg 30', ': lg 7')] },
      { say: 'Osztunk lg 7-tel: x egyenlő lg 30 per lg 7, az kb. 1,75.', show: [lev('x', T('lg 30', 'lg 7')), lev('x', '1,75', null, { jel: '≈' })] },
      { say: 'A c) részben kivonunk 16-ot: 4 az x-ediken egyenlő mínusz 16. Ennek nincs megoldása, mert a hatvány mindig pozitív.', show: [lev(`${H(4, 'x')} + 16`, '0', '− 16', LILAUJ), lev(H(4, 'x'), '−16', 'nincs megoldás', LILA)] },
      { say: 'Összefoglalva: az a) rész megoldása 3, a b) részé kb. 1,75, a c) résznek nincs megoldása.', show: valasz('a) x = <b>3</b>      b) x ≈ <b>1,75</b>      c) <b>nincs megoldás</b>') },
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A hatvány mindig pozitív: ha a jobb oldal nulla vagy negatív, nincs megoldás.', show: sor('blue', '0', `${H('a', 'x')} &gt; 0   ⟶   ${H('a', 'x')} = b,  b ≤ 0:  nincs megoldás`) },
      { say: 'Az első módszer a közös alap: ha a az u-adikon egyenlő a a v-ediken, akkor u egyenlő v.', show: sor('green', '1', `közös alap:   ${H('a', 'u')} = ${H('a', 'v')}  ⟹  u = v`) },
      { say: 'A második a kiemelés, ha összeg van: bontsd szét a kitevőt, és emeld ki a legkisebb kitevőjű hatványt.', show: sor('purple', '2', `kiemelés:   ${H('a', 'x + k')} = ${H('a', 'x')} · ${H('a', 'k')}`) },
      { say: 'A harmadik a logaritmus, ha nincs közös alap: x egyenlő lg b per lg a.', show: sor('amber', '3', `logaritmus:   x = ${T('lg b', 'lg a')}`) },
      { say: 'És minden megoldás végén ellenőrzés. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Ellenőrzés behelyettesítéssel! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
