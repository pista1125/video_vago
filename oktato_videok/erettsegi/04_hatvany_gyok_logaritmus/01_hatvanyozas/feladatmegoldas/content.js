// Érettségi · 4. Hatvány, gyök, logaritmus · 4.1 Hatványozás · FELADATMEGOLDÁS – villámkör (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból (6 feladat, 13 pont), egy saját gyakorló feladat és a házi kihívás (2 pont).
// Gyors tempó: kártya → rövid ⏸ (3 mp) → megoldás 1–2 lépésben → válasz. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;   // hatvány a szövegben
// rövid megállás a villámkörhöz
const MEG = 3;
const ALLJ = { t: 'szunet', sec: MEG, html: '⏸ Állítsd meg, ha kell!', sub: 'Gyorsan megy: próbáld meg fejben!' };

// Alap – kitevő – eredmény: a 4. témakör közös ábrája (4.1, 4.2, 4.3: mindig más hiányzik).
//   aker(2, 5, 32, 'eredmeny') -> svg;  hianyzik: 'alap' | 'kitevo' | 'eredmeny' | null
//   kulcsok: a, k, e (a három szám; a hiányzó helyén üres), q (a piros „?”), v (a hiányzó érték zölden, rejtve),
//            c (a három kis felirat: alap, kitevő, eredmény – rejtve; o.cimke: true -> rögtön látszik)
//   felfedés: cs(id, { rejt: ['q'], mutat: ['v'] });  feliratok: cs(id, { mutat: ['c'] });  o.sz: megjelenített szélesség
const aker = A.aker;  // engine/abrak.js

// egy villámköri feladat: kártya + rövid megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg, ha kell!', pause: MEG,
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
      { say: 'Mielőtt belevágunk: ezek a feladatok mindig ugyanabból a három lépésből állnak.', show: kiemelt('blue', 'A recept', 'Minden feladat ugyanaz a három lépés.') },
      { say: 'Először minden számot ugyanannak az alapnak a hatványaként írsz fel, többnyire a 2 hatványaként.', show: sor('blue', '1', `közös alap:   4 = ${H(2, 2)},   8 = ${H(2, 3)},   0,5 = ${H(2, '−1')}`) },
      { say: 'Aztán az azonosságokkal összevonod: szorzásnál összeadod a kitevőket, osztásnál kivonod, hatvány hatványánál szorzod.', show: sor('green', '2', 'azonosságok:   · ⟶ +      : ⟶ −      hatvány hatványa ⟶ ·') },
      { say: 'Végül, ha egyetlen hatvány maradt, leolvasod a kitevőt.', show: sor('purple', '3', `leolvasás:   ${H(2, 'n')} = ${H(2, 5)}   ⟶   n = 5`) },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Hányadik hatvány az 512?', steps: [
      KARTYA('Hányadik hatványra kell emelni a 2-t, hogy 512-t kapjunk?', 1, 1, '2021. május · I. rész, 2. feladat', 2, 'Hányadik hatványra kell emelni a 2-t, hogy <b>512</b>-t kapjunk?'),
      { say: 'Itt a kitevő hiányzik. Duplázzunk: 2, 4, 8, 16, 32, 64, 128, 256, 512. Ez kilenc lépés.',
        show: [{ ...A.abra('h', aker(2, 9, 512, 'kitevo', { cimke: true }), '2 a kérdőjeladikon egyenlő 512'), bal: true, w: 560 }, sor('blue', '1', '2, 4, 8, 16, 32, 64, 128, 256, 512'), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'A 2-t a kilencedik hatványra kell emelni. Ha a táblázatot fejből tudod, ez egy pillanat.', show: valasz(`${H(2, 9)} = 512   ⟶   a <b>9.</b> hatványra`) },
      { say: 'Ez 2 pont, és a 2 a kilencediken válasz is elfogadható. Ilyenkor a kitevőt keressük: ez lesz majd a logaritmus!', show: pontok(`9: 2 pont (a ${H(2, 9)} válasz is elfogadható)`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A 2 hányadik hatványa?', steps: [
      KARTYA('A 2 hányadik hatványával egyenlő ez a kifejezés: 2 a hetediken, szorozva 2 a harmadikon a negyediken, osztva 2 az ötödikennel?', 2, 1, '2020. május · I. rész, 3. feladat', 2,
        `A 2 hányadik hatványával egyenlő az alábbi kifejezés?\n${tort(`${H(2, 7)} · ${H(`(${H(2, 3)})`, 4)}`, H(2, 5))}`),
      { say: 'Először a zárójel: 2 a harmadikon a negyediken az 2 a tizenkettediken. Aztán szorzás: 7 meg 12, az 19.', show: sor('blue', '1', `${H(`(${H(2, 3)})`, 4)} = ${H(2, 12)}      ${H(2, 7)} · ${H(2, 12)} = ${H(2, 19)}`) },
      { say: 'Végül osztás: 19 mínusz 5, az 14.', show: sor('green', '2', `${H(2, 19)} : ${H(2, 5)} = ${H(2, 14)}`) },
      { say: 'A kifejezés a 2 tizennegyedik hatványa. Ez is 2 pont.', show: [valasz('a 2 <b>14.</b> hatványa'), pontok(`14: 2 pont (a ${H(2, 14)} válasz is elfogadható)`)] },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Mennyi n?', steps: [
      KARTYA('Határozd meg n értékét, ha 2 a négyzeten, a negyediken, osztva 8-cal egyenlő 2 az n-edikennel!', 3, 1, '2026. május · I. rész, 7. feladat', 2,
        `Határozza meg az alábbi egyenletben az n értékét!\n${tort(H(`(${H(2, 2)})`, 4), 8)} = ${H(2, 'n')}`),
      { say: 'A számláló 2 a nyolcadikon. A 8-at is felírjuk a 2 hatványaként: 2 a harmadikon.', show: sor('blue', '1', `${H(`(${H(2, 2)})`, 4)} = ${H(2, 8)}      8 = ${H(2, 3)}`) },
      { say: 'Osztás: 8 mínusz 3, az 5. Tehát n egyenlő 5.', show: [sor('green', '2', `${H(2, 8)} : ${H(2, 3)} = ${H(2, 5)}`), valasz('n = <b>5</b>')] },
      { say: 'Aki itt a 8-at nem írja át, az elakad. A közös alap az első lépés!', show: pontok('n = 5: 2 pont') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Mennyi x?', steps: [
      KARTYA('Oldd meg az egyenletet: 2-szer 2 a négyzeten a harmadikon, osztva 2 a negyedikennel, az 2 az x-ediken.', 4, 1, '2025. május · I. rész, 3. feladat', 2,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${tort(`2 · ${H(`(${H(2, 2)})`, 3)}`, H(2, 4))} = ${H(2, 'x')}`),
      { say: 'Figyelj az első kettesre: az 2 az elsőn! A zárójel 2 a hatodikon, a számláló tehát 2 a hetediken.', show: sor('blue', '1', `2 · ${H(`(${H(2, 2)})`, 3)} = ${H(2, 1)} · ${H(2, 6)} = ${H(2, 7)}`) },
      { say: 'Osztva 2 a negyedikennel: 2 a harmadikon. x egyenlő 3.', show: [sor('green', '2', `${H(2, 7)} : ${H(2, 4)} = ${H(2, 3)}`), valasz('x = <b>3</b>')] },
      { say: 'A tipikus hiba: az elöl álló 2-t elfelejtik, és 2 jön ki. A magányos 2 is egy kettes kitevővel, az 1-gyel!', show: pontok('x = 3: 2 pont      (a magányos 2 = 2<sup>1</sup>!)') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Tört kitevő', steps: [
      KARTYA('Add meg a értékét, ha tudjuk, hogy a az egykettediken egyenlő 4!', 5, 1, '2024. május · I. rész, 5. feladat', 2, `Adja meg <b>a</b> értékét, ha tudjuk, hogy ${H('a', '1/2')} = 4.`),
      { say: 'Most az alap hiányzik. Az egyketted kitevő négyzetgyököt jelent: gyök a egyenlő 4.',
        show: [{ ...A.abra('h', aker(16, '1/2', 4, 'alap', { cimke: true }), 'kérdőjel az egykettediken egyenlő 4'), bal: true, w: 560 }, sor('blue', '1', `${H('a', '1/2')} = √a = 4`)] },
      { say: 'Melyik szám gyöke 4? A 4 négyzete, vagyis 16.', show: [sor('green', '2', `a = ${H(4, 2)} = 16`), cs('h', { rejt: ['q'], mutat: ['v'] })] },
      { say: 'a egyenlő 16. Ellenőrzés: gyök 16 az 4. Ez is 2 pont.', show: [valasz('a = <b>16</b>'), pontok('a = 16: 2 pont')] },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Mértani sorozat tízhatványokkal', steps: [
      KARTYA('Egy mértani sorozat nyolcadik tagja 10 a huszadikon, kilencedik tagja 10 a huszonharmadikon. Add meg a hányadost és az első tagot!', 6, 2, '2024. október · I. rész, 11. feladat', 3,
        `Egy mértani sorozat nyolcadik tagja <b>${H(10, 20)}</b>, kilencedik tagja <b>${H(10, 23)}</b>.\nAdja meg a sorozat hányadosát és az első tagját!`),
      { say: 'A mértani sorozatban minden tag az előző q-szorosa. Tehát q a kilencedik tag osztva a nyolcadikkal: 10 a harmadikon, vagyis ezer.', show: sor('blue', '1', `q = ${tort(H(10, 23), H(10, 20))} = ${H(10, 3)} = 1000`) },
      { say: 'A nyolcadik tagig hétszer szoroztunk q-val. Visszafelé hétszer osztunk: 10 a huszadikon osztva 10 a huszonegyediken. Ez 10 a mínusz elsőn, vagyis 0,1.',
        show: sor('green', '2', `a<sub>1</sub> = ${tort(`a<sub>8</sub>`, H('q', 7))} = ${tort(H(10, 20), H(`(${H(10, 3)})`, 7))} = ${tort(H(10, 20), H(10, 21))} = ${H(10, '−1')} = 0,1`) },
      { say: 'A hányados ezer, az első tag 0,1. A mértani sorozatról a sorozatos videóban még sok szó lesz, itt csak a hatványozás kellett.', show: valasz('q = <b>1000</b>      a<sub>1</sub> = <b>0,1</b>') },
      { say: 'A hányados 1 pont, az első tag 2. A tipikus hiba: a 10 a huszonegyediken helyett 10 a tizediken jön ki, mert a hatvány hatványánál összeadják a kitevőket.', show: pontok(`q = 1000: 1 pont + a<sub>1</sub> = 0,1: 2 pont      ${H(`(${H(10, 3)})`, 7)} = ${H(10, 21)}, nem ${H(10, 10)}!`) },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Tört és negatív kitevő', steps: [
      KARTYA('Ez egy gyakorló feladat, nem érettségi: a második részben viszont sokszor kell. Mennyi n, ha 0,125-ször 4 a harmadikon egyenlő 2 az n-ediken? És mennyi 27 a kétharmadikon?', 7, 2, 'gyakorló feladat', null,
        `a)   0,125 · ${H(4, 3)} = ${H(2, 'n')}.   Mennyi n?\nb)   Mennyi ${H(27, '2/3')}?`),
      { say: 'Az a) részben a 0,125 egy nyolcad, vagyis 2 a mínusz harmadikon. A 4 a harmadikon 2 a hatodikon. Mínusz 3 meg 6, az 3.', show: [sor('blue', 'a', `0,125 · ${H(4, 3)} = ${H(2, '−3')} · ${H(2, 6)} = ${H(2, 3)}`), valasz('a)   n = <b>3</b>')] },
      { say: 'A b) részben előbb gyököt vonunk: köbgyök 27 az 3. Aztán négyzetre emelünk: 9.', show: [sor('green', 'b', `${H(27, '2/3')} = ${H('(<sup>3</sup>√27)', 2)} = ${H(3, 2)} = 9`), valasz('b)   <b>9</b>')] },
      { say: 'Ugyanaz a három lépés: közös alap, azonosságok, leolvasás. A tört kitevőnél pedig előbb gyök, aztán hatvány.', show: jegyzet('Tört kitevő: előbb gyök, aztán hatvány. Tizedes tört: írd át 2 hatványára!') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Először mindent írj át közös alapra, a 8-at, a 0,125-öt, a magányos 2-t is.', show: sor('blue', '1', `közös alap: 8 = ${H(2, 3)},   0,125 = ${H(2, '−3')},   2 = ${H(2, 1)}`) },
      { say: 'Hatvány hatványánál szorozz, ne adj össze!', show: sor('red', '2', `${H(`(${H(2, 3)})`, 4)} = ${H(2, 12)},   nem ${H(2, 7)}`) },
      { say: 'Ha egyetlen számot kérdeznek, egy szám legyen a válasz: a kitevő. Bár itt a 2 a tizennegyediken is elfogadható volt.', show: sor('green', '3', '„hányadik hatvány?” ⟶ a válasz a kitevő') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hat érettségi feladat, 13 pont! Jöjjön a házi kihívás: mennyi x értéke, ha 2 az x mínusz egyediken egyenlő 16?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 1, forras: '2021. október · I. rész, 8. feladat', pont: 2, html: `Adja meg x értékét, ha ${H(2, 'x − 1')} = 16.` } },
      { say: 'Segítség: írd fel a 16-ot is a 2 hatványaként, aztán a két kitevő egyenlő!', show: jegyzet(`16 = ${H(2, '?')}   ⟶   x − 1 = ?`) },
      { say: 'Ezzel a hatványozás a zsebedben van. A következő videóban a gyökökkel folytatjuk. Ügyes voltál, szia!', show: eredmeny('Megvan a hatványozás! 💪') },
    ] },
  ],
};
