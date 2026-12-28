// Érettségi · 4. Hatvány, gyök, logaritmus · 4.1 Hatványozás · FELADATMEGOLDÁS – villámkör (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból (6 feladat, 13 pont), egy saját gyakorló feladat és a házi kihívás (2 pont).
// Gyors tempó: kártya → ⏸ (5 mp) → soronkénti levezetés (lev, indok) → válasz. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, lev, indok, ALAPOK } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;   // hatvány a szövegben
// megállás a feladatok előtt
const MEG = 5;
const ALLJ = { t: 'szunet', eltunik: true, sec: MEG };

// Alap – kitevő – eredmény: a 4. témakör közös ábrája (4.1, 4.2, 4.3: mindig más hiányzik).
//   aker(2, 5, 32, 'eredmeny') -> svg;  hianyzik: 'alap' | 'kitevo' | 'eredmeny' | null
//   kulcsok: a, k, e (a három szám; a hiányzó helyén üres), q (a piros „?”), v (a hiányzó érték zölden, rejtve),
//            c (a három kis felirat: alap, kitevő, eredmény – rejtve; o.cimke: true -> rögtön látszik)
//   felfedés: cs(id, { rejt: ['q'], mutat: ['v'] });  feliratok: cs(id, { mutat: ['c'] });  o.sz: megjelenített szélesség
const aker = A.aker;  // engine/abrak.js

// egy villámköri feladat: kártya + rövid megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: MEG,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...ALLJ })] });

module.exports = {
  id: 'erettsegi_4_1_hatvanyozas_feladatmegoldas',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'Hatványozás – villámkör',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted a hatványozás azonosságait. Most villámkör jön: hat igazi érettségi feladat, gyors tempóban.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Ezek az első rész feladatai, mindegyik két-három pont. Az érettségin egy-egy ilyenre egy-két perced van, itt is gyorsan haladunk.',
      show: [{ t: 'emoji', e: '⚡', at: 0.1 }, { t: 'iras', text: 'gyors, biztos pontok', at: 0.45 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg fejben vagy egy papíron!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz „hányadik hatvány”, „mennyi n”, egy tört kitevő, egy mértani sorozat, és a végén egy gyakorló feladat tört és negatív kitevővel.',
      show: { t: 'temak', cim: '⚡ Villámkör', items: [
        { html: 'Hányadik hatvány?', szo: 'hányadik' }, { html: 'Mennyi n?', szo: 'mennyi n' },
        { html: 'Tört kitevő', szo: 'tört' }, { html: 'Mértani sorozat', szo: 'sorozat' }] } },
    { say: 'Kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.4 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.1', title: 'Hatványozás – villámkör', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'Három lépés', steps: [
      { say: 'Mielőtt belevágunk: ezeket a feladatokat úgy oldjuk meg, mint egy egyenletet, mindig ugyanazzal a három lépéssel.', show: kiemelt('blue', 'A recept', 'Úgy oldjuk meg, mint egy egyenletet: soronként.') },
      { say: 'Először minden számot ugyanannak az alapnak a hatványaként írsz fel, többnyire a 2 hatványaként.', show: sor('blue', '1', `közös alap:   4 = ${H(2, 2)},   8 = ${H(2, 3)},   0,5 = ${H(2, '−1')}`) },
      { say: 'Aztán az azonosságokkal mindkét oldalon egyetlen hatványt csinálsz: szorzásnál összeadod a kitevőket, osztásnál kivonod, hatvány hatványánál szorzod.', show: sor('green', '2', 'azonosságok:   · ⟶ +      : ⟶ −      hatvány hatványa ⟶ ·') },
      { say: 'Végül ott áll például, hogy 2 az ötödiken egyenlő 2 az n-ediken.', show: [sor('purple', '3', 'a kitevők összehasonlítása:'), lev(H(2, 5), H(2, 'n'))] },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük.', show: indok(ALAPOK) },
      { say: 'Tehát 5 egyenlő n. Ezt az indoklást minden feladatnál mondd ki, és írd is le!', show: lev('5', 'n') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Hányadik hatvány az 512?', steps: [
      KARTYA('Hányadik hatványra kell emelni a 2-t, hogy 512-t kapjunk?', 1, 1, '2021. május · I. rész, 2. feladat', 2, 'Hányadik hatványra kell emelni a 2-t, hogy <b>512</b>-t kapjunk?'),
      { say: 'Itt a kitevő hiányzik, legyen ez n. Az egyenlet: 2 az n-ediken egyenlő 512.',
        show: [{ ...A.abra('h', aker(2, 9, 512, 'kitevo', { cimke: true }), '2 a kérdőjeladikon egyenlő 512'), bal: true, w: 560 }, lev(H(2, 'n'), '512', `512 = ${H(2, 9)}`)] },
      { say: 'Az 512-t is a 2 hatványaként írom fel. Duplázzunk: 2, 4, 8, 16, 32, 64, 128, 256, 512. Ez kilenc darab kettes szorzata, vagyis 2 a kilencediken.', show: lev(H(2, 'n'), H(2, 9)) },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük.', show: indok(ALAPOK) },
      { say: 'Tehát n egyenlő 9.', show: [lev('n', '9'), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'A 2-t a kilencedik hatványra kell emelni. Ez 2 pont, és a 2 a kilencediken válasz is elfogadható. Ilyenkor a kitevőt keressük: ez lesz majd a logaritmus!', show: [valasz('a <b>9.</b> hatványra'), pontok(`9: 2 pont (a ${H(2, 9)} is jó)`)] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A 2 hányadik hatványa?', steps: [
      KARTYA('A 2 hányadik hatványával egyenlő ez a kifejezés: 2 a hetediken, szorozva 2 a harmadikon a negyediken, osztva 2 az ötödikennel?', 2, 1, '2020. május · I. rész, 3. feladat', 2,
        `A 2 hányadik hatványával egyenlő az alábbi kifejezés?      ${tort(`${H(2, 7)} · ${H(`(${H(2, 3)})`, 4)}`, H(2, 5))}`),
      { say: 'Itt nincs ismeretlen, egy kifejezést alakítunk át lépésről lépésre. Először a zárójel: hatvány hatványánál a kitevőket összeszorzom. 3-szor 4, az 12: 2 a tizenkettediken.', show: lev(tort(`${H(2, 7)} · ${H(`(${H(2, 3)})`, 4)}`, H(2, 5)), tort(`${H(2, 7)} · ${H(2, 12)}`, H(2, 5)), 'hatvány hatványa: 3 · 4 = 12') },
      { say: 'Aztán a számláló: szorzásnál a kitevőket összeadom. 7 meg 12, az 19.', show: lev('', tort(H(2, 19), H(2, 5)), 'szorzás: 7 + 12 = 19') },
      { say: 'Végül az osztás: a kitevőket kivonom. 19 mínusz 5, az 14.', show: lev('', H(2, 14), 'osztás: 19 − 5 = 14') },
      { say: 'A kifejezés a 2 tizennegyedik hatványa. Ez is 2 pont.', show: [valasz('a 2 <b>14.</b> hatványa'), pontok(`14: 2 pont (a ${H(2, 14)} válasz is elfogadható)`)] },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Mennyi n?', steps: [
      KARTYA('Határozd meg n értékét, ha 2 a négyzeten, a negyediken, osztva 8-cal egyenlő 2 az n-edikennel!', 3, 1, '2026. május · I. rész, 7. feladat', 2,
        `Határozza meg az alábbi egyenletben az n értékét!      ${tort(H(`(${H(2, 2)})`, 4), 8)} = ${H(2, 'n')}`),
      { say: 'Ez egy egyenlet. A bal oldalt számoljuk ki, a jobb oldalon marad a 2 az n-ediken. Az első lépés a közös alap: a 8 az 2 a harmadikon.', show: lev(tort(H(`(${H(2, 2)})`, 4), 8), H(2, 'n'), `8 = ${H(2, 3)}`) },
      { say: 'A számlálóban hatvány hatványa van, a kitevőket összeszorzom: 2-szer 4, az 8.', show: lev(tort(H(`(${H(2, 2)})`, 4), H(2, 3)), H(2, 'n'), 'hatvány hatványa: 2 · 4 = 8') },
      { say: 'Most a bal oldalon 2 a nyolcadikon van osztva 2 a harmadikonnal. Osztásnál a kitevőket kivonom: 8 mínusz 3, az 5.', show: lev(tort(H(2, 8), H(2, 3)), H(2, 'n'), 'osztás: 8 − 3 = 5') },
      { say: 'A bal oldal 2 az ötödiken, a jobb oldal 2 az n-ediken.', show: lev(H(2, 5), H(2, 'n')) },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük.', show: indok(ALAPOK) },
      { say: 'Tehát n egyenlő 5. Ez 2 pont. Aki a 8-at nem írja át, az elakad: a közös alap az első lépés!', show: [lev('5', 'n'), valasz('n = <b>5</b>      (2 pont)')] },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Mennyi x?', steps: [
      KARTYA('Oldd meg az egyenletet: 2-szer 2 a négyzeten a harmadikon, osztva 2 a negyedikennel, az 2 az x-ediken.', 4, 1, '2025. május · I. rész, 3. feladat', 2,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!      ${tort(`2 · ${H(`(${H(2, 2)})`, 3)}`, H(2, 4))} = ${H(2, 'x')}`),
      { say: 'Megint a bal oldalt számoljuk ki. Figyelj az első kettesre: az 2 az elsőn! A zárójelnél a kitevőket szorzom: 2-szer 3, az 6.', show: lev(tort(`2 · ${H(`(${H(2, 2)})`, 3)}`, H(2, 4)), H(2, 'x'), `2 = ${H(2, 1)},   ${H(`(${H(2, 2)})`, 3)} = ${H(2, 6)}`) },
      { say: 'A számlálóban szorzás van, a kitevőket összeadom: 1 meg 6, az 7.', show: lev(tort(`${H(2, 1)} · ${H(2, 6)}`, H(2, 4)), H(2, 'x'), 'szorzás: 1 + 6 = 7') },
      { say: '2 a hetediken osztva 2 a negyedikennel. A kitevőket kivonom: 7 mínusz 4, az 3.', show: lev(tort(H(2, 7), H(2, 4)), H(2, 'x'), 'osztás: 7 − 4 = 3') },
      { say: 'A bal oldal 2 a harmadikon, a jobb oldal 2 az x-ediken.', show: lev(H(2, 3), H(2, 'x')) },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük.', show: indok(ALAPOK) },
      { say: 'Tehát x egyenlő 3, ez 2 pont. A tipikus hiba: az elöl álló 2-t elfelejtik, és 2 jön ki. A magányos 2 is egy hatvány, a kitevője 1!', show: [lev('3', 'x'), valasz('x = <b>3</b>      (2 pont)')] },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Tört kitevő', steps: [
      KARTYA('Add meg a értékét, ha tudjuk, hogy a az egykettediken egyenlő 4!', 5, 1, '2024. május · I. rész, 5. feladat', 2, `Adja meg <b>a</b> értékét, ha tudjuk, hogy ${H('a', '1/2')} = 4.`),
      { say: 'Most az alap hiányzik. Az egyketted kitevő négyzetgyököt jelent.',
        show: [{ ...A.abra('h', aker(16, '1/2', 4, 'alap', { cimke: true }), 'kérdőjel az egykettediken egyenlő 4'), bal: true, w: 560 }, lev(H('a', '1/2'), '4', `${H('a', '1/2')} = √a`)] },
      { say: 'Tehát gyök a egyenlő 4. A gyököt úgy tüntetem el, hogy mindkét oldalt négyzetre emelem.', show: lev('√a', '4', 'négyzetre emelés') },
      { say: 'A bal oldalon a marad, a jobb oldalon 4 a négyzeten.', show: lev('a', H(4, 2)) },
      { say: 'Vagyis a egyenlő 16.', show: [lev('a', '16'), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'Négyzetre emelés után mindig ellenőrzünk: gyök 16 az 4, tehát jó. Ez is 2 pont.', show: [valasz('a = <b>16</b>,   mert √16 = 4'), pontok('a = 16: 2 pont')] },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Mértani sorozat tízhatványokkal', steps: [
      KARTYA('Egy mértani sorozat nyolcadik tagja 10 a huszadikon, kilencedik tagja 10 a huszonharmadikon. Add meg a hányadost és az első tagot!', 6, 2, '2024. október · I. rész, 11. feladat', 3,
        `Egy mértani sorozat nyolcadik tagja <b>${H(10, 20)}</b>, kilencedik tagja <b>${H(10, 23)}</b>.\nAdja meg a sorozat hányadosát és az első tagját!`),
      { say: 'A mértani sorozatban minden tag az előző q-szorosa. A kilencedik tag tehát a nyolcadik tag szorozva q-val. Mindkét oldalt elosztom 10 a huszadikonnal.', show: lev(H(10, 23), `${H(10, 20)} · q`, `: ${H(10, 20)}`) },
      { say: 'A kitevőket kivonom: 23 mínusz 20, az 3. q egyenlő 10 a harmadikon, vagyis ezer.', show: lev(H(10, 3), 'q', `${H(10, 3)} = 1000`) },
      { say: 'Most az első tag. Az első tagtól a nyolcadikig hétszer szorzunk q-val, ezért a nyolcadik tag egyenlő a egyszer q a hetediken.', show: { ...lev(H(10, 20), `a<sub>1</sub> · ${H(`(${H(10, 3)})`, 7)}`, `a<sub>8</sub> = a<sub>1</sub> · ${H('q', 7)}`), tone: 'purple', uj: true } },
      { say: 'Hatvány hatványánál a kitevőket szorzom: 3-szor 7, az 21. Aztán mindkét oldalt elosztom 10 a huszonegyedikennel.', show: { ...lev(H(10, 20), `a<sub>1</sub> · ${H(10, 21)}`, `: ${H(10, 21)}`), tone: 'purple' } },
      { say: '20 mínusz 21, az mínusz 1. Az első tag 10 a mínusz elsőn, vagyis 0,1.', show: { ...lev(H(10, '−1'), 'a<sub>1</sub>', `${H(10, '−1')} = 0,1`), tone: 'purple' } },
      { say: 'A hányados ezer, ez 1 pont. Az első tag 0,1, ez 2 pont. A tipikus hiba: a hatvány hatványánál összeadják a kitevőket, és 10 a huszonegyediken helyett 10 a tizediken jön ki.', show: valasz('q = <b>1000</b>  (1 pont)      a<sub>1</sub> = <b>0,1</b>  (2 pont)') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Tört és negatív kitevő', steps: [
      KARTYA('Ez egy gyakorló feladat, nem érettségi: a második részben viszont sokszor kell. Mennyi n, ha 0,125-ször 4 a harmadikon egyenlő 2 az n-ediken? És mennyi 27 a kétharmadikon?', 7, 2, 'gyakorló feladat', null,
        `a)   0,125 · ${H(4, 3)} = ${H(2, 'n')}.   Mennyi n?\nb)   Mennyi ${H(27, '2/3')}?`),
      { say: 'Az a) rész egyenlet, a bal oldalt számoljuk ki. A 0,125 egy nyolcad, vagyis 2 a mínusz harmadikon. A 4 az 2 a négyzeten, ezért 4 a harmadikon az 2 a hatodikon.', show: lev(`0,125 · ${H(4, 3)}`, H(2, 'n'), `0,125 = ${H(2, '−3')},   ${H(4, 3)} = ${H(2, 6)}`) },
      { say: 'Szorzásnál a kitevőket összeadom: mínusz 3 meg 6, az 3.', show: lev(`${H(2, '−3')} · ${H(2, 6)}`, H(2, 'n'), 'szorzás: −3 + 6 = 3') },
      { say: 'A bal oldal 2 a harmadikon, a jobb oldal 2 az n-ediken.', show: lev(H(2, 3), H(2, 'n')) },
      { say: 'A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük. Tehát n egyenlő 3.', show: [indok(ALAPOK), lev('3', 'n')] },
      { say: 'A b) részben nincs ismeretlen, csak kiszámoljuk. A tört kitevőnél a nevező a gyök, a számláló a hatvány: köbgyök 27, a négyzeten.', show: { ...lev(H(27, '2/3'), H('(<sup>3</sup>√27)', 2), '<sup>3</sup>√27 = 3'), tone: 'purple', uj: true } },
      { say: 'Köbgyök 27 az 3, a négyzete 9.', show: { ...lev('', `${H(3, 2)} = 9`), tone: 'purple' } },
      { say: 'Tehát n egyenlő 3, a b) válasza pedig 9. Tört kitevőnél előbb gyök, aztán hatvány!', show: valasz('a)   n = <b>3</b>          b)   <b>9</b>') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Először mindent írj át közös alapra, a 8-at, a 0,125-öt, a magányos 2-t is.', show: sor('blue', '1', `közös alap: 8 = ${H(2, 3)},   0,125 = ${H(2, '−3')},   2 = ${H(2, 1)}`) },
      { say: 'Hatvány hatványánál szorozz, ne adj össze!', show: sor('red', '2', `${H(`(${H(2, 3)})`, 4)} = ${H(2, 12)},   nem ${H(2, 7)}`) },
      { say: 'Az egyenletet soronként vezesd le, és a végén írd oda az indoklást: a hatványalapok megegyeznek, ezért a kitevők is megegyeznek.', show: sor('purple', '3', 'indoklás: a hatványalapok megegyeznek, ezért a kitevők is') },
      { say: 'Ha egyetlen számot kérdeznek, egy szám legyen a válasz: a kitevő. Bár itt a 2 a tizennegyediken is elfogadható volt.', show: sor('green', '4', '„hányadik hatvány?”   –   a válasz a kitevő') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hat érettségi feladat, 13 pont! Jöjjön a házi kihívás: mennyi x értéke, ha 2 az x mínusz egyediken egyenlő 16?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 1, forras: '2021. október · I. rész, 8. feladat', pont: 2, html: `Adja meg x értékét, ha ${H(2, 'x − 1')} = 16.` } },
      { say: 'Segítség: írd fel a 16-ot is a 2 hatványaként! Ha a hatványalapok megegyeznek, akkor a kitevők is. Vezesd le szépen, soronként!', show: jegyzet(`Írd fel a 16-ot is a 2 hatványaként, és vezesd le soronként!`) },
      { say: 'Ezzel a hatványozás a zsebedben van. A következő videóban a gyökökkel folytatjuk. Ügyes voltál, szia!', show: eredmeny('Megvan a hatványozás! 💪') },
    ] },
  ],
};
