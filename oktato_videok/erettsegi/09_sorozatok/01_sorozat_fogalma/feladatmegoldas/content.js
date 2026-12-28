// Érettségi · 9. Sorozatok · 9.1 A sorozat fogalma, megadási módjai · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladat: 2021. október, I. rész 10. (2 pont, a pontozás a javítási-értékelési útmutatóból).
// A feladattérkép szerint az altémához tartozó másik középszintű feladat (2021. okt. 9., periodikus munkarend) a 3.1 feladatmegoldóban
// már szerepel: csak visszautalás. Ezért hét saját, érettségi szintű gyakorló feladat és a házi kihívás. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak91.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak91');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const h = (i) => `h<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- ábrák ----
const HAL = S.szalag(['200', '240', '300', '390', '525'], { betu: 'h', rejt: [1, 2, 3, 4], ny: ['·1,5 − 60', '·1,5 − 60', '·1,5 − 60', '·1,5 − 60'], s: 160 });
const VOLGY = S.pontsor({ from: 0, to: 6, lo: -5, hi: 6, racs: true, xnev: 'n', ynev: 'cₙ', f: (n) => n * n - 4 * n, n2: 5, cimkek: true, szin: 'lila', alul: (n) => n <= 3 });
const PER = S.szalag(['2', '5', '3', '−2', '−5', '−3', '2', '5'], { rejt: [2, 3, 4, 5, 6, 7], s: 130, pont3: true });

module.exports = {
  id: 'erettsegi_9_1_sorozat_fogalma_feladatmegoldas',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'A sorozat fogalma – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a sorozat fogalmát és a megadási módjait. Most feladatokon gyakorolunk: egy igazi érettségi feladat és hét gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! 1, 11, 21, 1211, 111221. Mi a következő tag? Segítség: olvasd fel hangosan az előző tagot!',
      show: [{ t: 'iras', text: '1, 11, 21, 1211, 111221, …', at: 0.2 }, { t: 'jel', text: '?', at: 0.75 }] },
    { say: 'A választ az ötödik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz rekurzió, tagja-e kérdés, képletkeresés, szöveges modell, monotonitás és összegsorozat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tagok kiszámítása', szo: 'rekurzió' }, { html: 'Tagja-e?', szo: 'tagja-e' },
        { html: 'Képletkeresés', szo: 'képletkeresés' }, { html: 'Szöveges modell', szo: 'szöveges' },
        { html: 'Monotonitás', szo: 'monotonitás' }, { html: 'Összegsorozat', szo: 'összegsorozat' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.1', title: 'A sorozat fogalma – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Rekurzív sorozat tagjai', steps: [
      KARTYA('Az első igazi érettségi feladat, 2021 októberéből. Egy sorozat első tagja 5. A második tagtól kezdve minden tag az előző tag mínusz 2-szeresénél 1-gyel nagyobb szám. Add meg a sorozat második és harmadik tagját!',
        1, 1, '2021. október · I. rész, 10. feladat', 2, 'Egy sorozat első tagja 5.\nA második tagtól kezdve minden tag az előző tag (–2)-szeresénél 1-gyel nagyobb szám.\nAdja meg a sorozat második és harmadik tagját!'),
      { say: 'Ez egy rekurzió szövegben. Képlettel: a egy egyenlő 5, és a következő tag az előző mínusz 2-szerese, plusz 1.', show: sor('blue', '1', `${a(1)} = 5,      ${a('n+1')} = (−2) · ${a('n')} + 1`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: lépésenként', steps: [
      { say: 'A második tag: 5-ször mínusz 2, az mínusz 10, plusz 1, az mínusz 9.', show: sor('blue', '2', `${a(2)} = 5 · (−2) + 1 = −10 + 1 = −9`) },
      { say: 'A harmadik tag: mínusz 9-szer mínusz 2, az plusz 18, plusz 1, az 19.', show: sor('purple', '3', `${a(3)} = (−9) · (−2) + 1 = 18 + 1 = 19`) },
      { say: 'A második tag mínusz 9, a harmadik 19. Mindkettő 1-1 pont.', show: [valasz(`${a(2)} = <b>−9</b>,      ${a(3)} = <b>19</b>`), pontok('második tag 1 pont + harmadik tag 1 pont')] },
      { say: 'A tipikus hiba: a harmadik tagnál elveszik az előjel. Mínusz 9-szer mínusz 2 plusz 18, nem mínusz 18! Tedd zárójelbe a negatív számot!', show: jegyzet('(−9) · (−2) = <b>+18</b>: a negatív számot tedd zárójelbe!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Tagok explicit képletből', steps: [
      KARTYA('A második egy gyors gyakorló feladat. Egy sorozat n-edik tagja 3n négyzet mínusz 2n. Számítsd ki az első három tagot és a tizedik tagot!',
        2, 1, GY, null, `Egy sorozat n-edik tagja   ${a('n')} = 3${N('n')} − 2n   (n ∈ ℕ⁺).\nSzámítsd ki a sorozat első három tagját és a 10. tagját!`),
      { say: 'n helyére 1-et írok: 3 mínusz 2, az 1. A második: 3-szor 4, az 12, mínusz 4, az 8.', show: sor('blue', '1', `${a(1)} = 3 · 1 − 2 = 1,      ${a(2)} = 3 · 4 − 4 = 8`) },
      { say: 'A harmadik: 3-szor 9, az 27, mínusz 6, az 21.', show: sor('blue', '2', `${a(3)} = 3 · 9 − 6 = 21`) },
      { say: 'A tizedik: 3-szor 100, az 300, mínusz 20, az 280. Nem kell kiszámolni a közbülső tagokat.', show: sor('purple', '3', `${a(10)} = 3 · ${N('10')} − 2 · 10 = 300 − 20 = 280`) },
      { say: 'Az eredmények: 1, 8, 21 és 280.', show: valasz(`${a(1)} = <b>1</b>,   ${a(2)} = <b>8</b>,   ${a(3)} = <b>21</b>,   ${a(10)} = <b>280</b>`) },
      { say: 'A tipikus hiba: 3n négyzetnél előbb szoroznak, és 3n-et emelik négyzetre. A hatványozás az első: 3-szor n négyzet!', show: jegyzet(`3${N('n')} = 3 · ${N('n')},   nem ${N('(3n)')}:   n = 2-nél 12, nem 36!`) },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Tagja-e a sorozatnak?', steps: [
      KARTYA('A harmadik: tagja-e az 5n plusz 3 sorozatnak a 2026? És a 2028? Ha igen, hányadik tagja?',
        3, 1, GY, null, `Egy sorozat n-edik tagja   ${a('n')} = 5n + 3.\nTagja-e a sorozatnak a 2026, illetve a 2028? Ha igen, hányadik tagja?`),
      { say: 'Megoldjuk az 5n plusz 3 egyenlő 2026 egyenletet. Kivonok 3-at: 5n egyenlő 2023.', show: [lev('5n + 3', '2026', '− 3', { tone: 'red' }), lev('5n', '2023', ': 5', { tone: 'red' })] },
      { say: 'Osztok 5-tel: n egyenlő 404,6. Ez nem egész, tehát a 2026 nem tagja a sorozatnak.', show: lev('n', '404,6', 'nem egész: <b>nem tag</b>', { tone: 'red' }) },
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: a 2028', steps: [
      { say: 'Most a 2028-cal: 5n plusz 3 egyenlő 2028. Megint kivonok 3-at: 5n egyenlő 2025.', show: [lev('5n + 3', '2028', '− 3', { tone: 'green' }), lev('5n', '2025', ': 5', { tone: 'green' })] },
      { say: 'Osztok 5-tel: n egyenlő 405. Ez pozitív egész: a 2028 a 405. tag.', show: lev('n', '405', 'pozitív egész ✓', { tone: 'green' }) },
      { say: 'Ellenőrzés: 5-ször 405 az 2025, plusz 3, az 2028.', show: ELL(`${a(405)} = 5 · 405 + 3 = 2028 ✓`) },
      { say: 'A 2026 nem tag, a 2028 a 405. tag.', show: valasz('2026: <b>nem tag</b>;      2028: a <b>405.</b> tag') },
      { say: 'Ugyanezt oszthatósággal is láthatod: a tagok 5-tel osztva mindig 3 maradékot adnak. A 2026 maradéka 1, a 2028-é 3.', show: jegyzet('Gyors ellenőrzés: minden tag 5-tel osztva 3 maradékot ad (2028 igen, 2026 nem).') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Képlet az első tagokból', steps: [
      KARTYA('A negyedik: add meg a sorozatok egy lehetséges képletét az első tagokból, és számítsd ki a tizedik tagot! Az a sorozat: 3, 6, 11, 18, 27. A b sorozat: egy harmad, mínusz kettő ötöd, három heted, mínusz négy kilenced.',
        4, 2, GY, null, `Adj meg egy-egy explicit képletet, és számítsd ki a 10. tagot!\na)  3, 6, 11, 18, 27, …          b)  ${tort(1, 3)}, ${tort('−2', 5)}, ${tort(3, 7)}, ${tort('−4', 9)}, …`),
      { say: 'Az a sorozatban írjuk a sorszámot a tagok fölé! 3 az 1 plusz 2, 6 a 4 plusz 2, 11 a 9 plusz 2. Minden tag egy négyzetszám plusz 2.', show: sor('blue', 'a', `3 = 1 + 2,   6 = 4 + 2,   11 = 9 + 2,   18 = 16 + 2   ⟶   ${a('n')} = ${N('n')} + 2`) },
      { say: 'A tizedik tag: 100 plusz 2, az 102.', show: [sor('blue', '', `${a(10)} = ${N('10')} + 2 = 102`), ELL(`${a(5)} = 25 + 2 = 27 ✓`)] },
    ] },
    // 8
    { kicker: '4. feladat', title: '4. b) sorozat: előjel, számláló, nevező', steps: [
      { say: 'A b sorozatban külön nézem az előjelet, a számlálót és a nevezőt. Az előjel plusszal indul és váltakozik: mínusz 1 az n plusz egyediken. A számláló n, a nevező a páratlan számok 3-tól: 2n plusz 1.',
        show: sor('purple', 'b', `előjel: ${K('(−1)', 'n+1')},   számláló: n,   nevező: 2n + 1   ⟶   b<sub>n</sub> = ${K('(−1)', 'n+1')} · ${tort('n', '2n + 1')}`) },
      { say: 'A tizedik tag: a 10 páros, ezért mínusz előjel. Mínusz tíz huszonegyed.', show: [sor('purple', '', `b<sub>10</sub> = ${K('(−1)', 11)} · ${tort(10, 21)} = −${tort(10, 21)}`), ELL(`b<sub>2</sub> = ${K('(−1)', 3)} · ${tort(2, 5)} = −${tort(2, 5)} ✓`)] },
      { say: 'Az eredmények: n négyzet plusz 2, a tizedik tag 102; és a b sorozat tizedik tagja mínusz tíz huszonegyed.', show: valasz(`${a('n')} = ${N('n')} + 2,  ${a(10)} = <b>102</b>;      b<sub>10</sub> = <b>−${tort(10, 21)}</b>`) },
      { say: 'Ha mínusz 1 az n-ediket írtad, az első tag negatív lenne. Mindig ellenőrizd az első tagot!', show: jegyzet(`${K('(−1)', 'n')} mínusszal indul, ${K('(−1)', 'n+1')} plusszal: ellenőrizd n = 1-re!`) },
    ] },
    // 9
    { kicker: '5. feladat', title: 'Halak a tóban', steps: [
      KARTYA('Az ötödik egy szöveges modell. Egy tóban az első év elején 200 hal él. Minden évben a halak száma másfélszeresére nő, majd az év végén 60 halat kifognak. a) Hány hal lesz a második, a harmadik és a negyedik év elején? b) Hányadik év elején lesz először 500-nál több hal a tóban?',
        5, 2, GY, null, 'Egy tóban az 1. év elején <b>200</b> hal él. Minden évben a halak száma az év során <b>1,5-szeresére</b> nő, majd az év végén <b>60</b> halat kifognak.\na) Hány hal lesz a tóban a 2., a 3. és a 4. év elején?\nb) Hányadik év elején lesz a tóban először 500-nál több hal?'),
      { say: 'Legyen h n a halak száma az n-edik év elején. Az első év elején 200. Egy év alatt másfélszeres lesz, aztán elvesz 60-at: ez egy rekurzió.',
        show: sor('blue', '1', `${h(1)} = 200,      ${h('n+1')} = 1,5 · ${h('n')} − 60`) },
    ] },
    // 10
    { kicker: '5. feladat', title: '5. megoldás: lépésről lépésre', steps: [
      { say: 'A második év elején: 300 mínusz 60, az 240. A harmadik: 360 mínusz 60, az 300. A negyedik: 450 mínusz 60, az 390.',
        show: [telj(A.abra('hal', HAL, 'a halak száma évről évre, dobozokban, közöttük nyilak: másfélszeres mínusz 60')), cs('hal', { mutat: ['y0', 'd1', 'y1', 'd2', 'y2', 'd3'] }), sor('blue', 'a', `${h(2)} = 300 − 60 = 240,   ${h(3)} = 360 − 60 = 300,   ${h(4)} = 450 − 60 = 390`)] },
      { say: 'A b részben lépünk tovább: az ötödik év elején 585 mínusz 60, az 525. Ez már több, mint 500, a 390 még nem volt.', show: [cs('hal', { mutat: ['y3', 'd4', 'k4'] }), sor('purple', 'b', `${h(5)} = 1,5 · 390 − 60 = 585 − 60 = 525 &gt; 500,      ${h(4)} = 390 &lt; 500`)] },
      { say: 'Tehát a második, harmadik, negyedik év elején 240, 300 és 390 hal lesz, és az ötödik év elején lesz először 500-nál több.', show: valasz(`a) <b>240</b>, <b>300</b>, <b>390</b>      b) az <b>5.</b> év elején (525 hal)`) },
      { say: 'A tipikus hiba: a 60-at a szorzás előtt vonják le. A sorrend a szövegből jön: előbb szaporodnak, aztán halásznak.', show: jegyzet('A szöveg sorrendje számít: 1,5 · 200 − 60, nem 1,5 · (200 − 60)!') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! 1, 11, 21, 1211, 111221. Mi a következő?', show: sor('blue', '❓', '1,   11,   21,   1211,   111221,   … ?') },
      { say: 'Olvasd fel az előző tagot! Az 1: egy darab egyes, vagyis 11. A 11: két darab egyes, vagyis 21. A 21: egy kettes, egy egyes, vagyis 1211.', show: sor('purple', '1', '1 ⟶ „egy egyes” = 11 ⟶ „két egyes” = 21 ⟶ „egy kettes, egy egyes” = 1211') },
      { say: 'A 111221: három egyes, két kettes, egy egyes. Ebből lesz a 312211.', show: sor('purple', '2', '111221 ⟶ „három egyes, két kettes, egy egyes” = 312211') },
      { say: 'A következő tag tehát 312211.', show: valasz('A következő tag: <b>312211</b>') },
      { say: 'Ez is rekurzív megadás, csak a szabály szöveg, nem képlet. Ezt a sorozatot nevezik „mondd, amit látsz” sorozatnak.', show: jegyzet('Rekurzió szöveges szabállyal: a következő tag az előző „felolvasása”.') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Monoton vagy nem?', steps: [
      KARTYA('A hatodik: döntsd el a négy sorozatról, hogy monoton-e, és ha igen, növekvő vagy csökkenő! a n egyenlő 7 mínusz 2n; b n egyenlő mínusz 1 az n-ediken per n; c n egyenlő n négyzet mínusz 4n; d n egyenlő n per n plusz 1.',
        6, 2, GY, null, `Döntsd el, hogy monoton-e a sorozat! Ha igen, növekvő vagy csökkenő?\n${a('n')} = 7 − 2n          b<sub>n</sub> = ${tort(K('(−1)', 'n'), 'n')}          c<sub>n</sub> = ${N('n')} − 4n          d<sub>n</sub> = ${tort('n', 'n + 1')}`),
      { say: 'Az a sorozatban a következő tag mínusz az előző: mindig mínusz 2. Negatív, tehát szigorúan monoton csökkenő: 5, 3, 1, és így tovább.', show: sor('blue', 'a', `${a('n+1')} − ${a('n')} = (5 − 2n) − (7 − 2n) = −2 &lt; 0   ⟶   szigorúan csökkenő`) },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: b), c), d)', steps: [
      { say: 'A b sorozat: mínusz 1, egy ketted, mínusz egy harmad, egy negyed. Váltakozik az előjel, hol nő, hol csökken: nem monoton.', show: sor('red', 'b', `−1,   ${tort(1, 2)},   −${tort(1, 3)},   ${tort(1, 4)}, …   ⟶   nem monoton`) },
      { say: 'A c sorozat: mínusz 3, mínusz 4, mínusz 3, 0, 5. Először csökken, aztán nő: nem monoton. Ehhez elég az ellenpélda: a második kisebb az elsőnél, a harmadik nagyobb a másodiknál.',
        show: [GR('c', VOLGY, 'a c sorozat pontjai: lefelé, majd felfelé'), cs('c', { mutat: [S.mind('p', 1, 5)] }), sor('red', 'c', `c<sub>2</sub> &lt; c<sub>1</sub>,   de   c<sub>3</sub> &gt; c<sub>2</sub>   ⟶   nem monoton`)] },
      { say: 'A d sorozat: egy ketted, kettő harmad, három negyed. Írjuk át: 1 mínusz 1 per n plusz 1. Ahogy n nő, a levont tört csökken, tehát a sorozat szigorúan monoton növekvő.', show: sor('green', 'd', `d<sub>n</sub> = 1 − ${tort(1, 'n + 1')}   ⟶   szigorúan növekvő`) },
      { say: 'Az a csökkenő, a d növekvő, a b és a c nem monoton.', show: valasz('a) <b>csökkenő</b>    b), c) <b>nem monoton</b>    d) <b>növekvő</b>') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Tag az összegből', steps: [
      KARTYA('A hetedik: egy sorozat első n tagjának összege 3n négyzet mínusz n. Mennyi az első, a második és a tizedik tag? Add meg az általános tagot is!',
        7, 3, GY, null, `Egy sorozat első n tagjának összege   S<sub>n</sub> = 3${N('n')} − n.\nSzámítsd ki az ${a(1)}, ${a(2)} és ${a(10)} tagot, és add meg az ${a('n')} képletét!`),
      { say: 'Az első tag maga az első összeg: S egy egyenlő 3 mínusz 1, az 2.', show: sor('blue', '1', `${a(1)} = S<sub>1</sub> = 3 − 1 = 2`) },
      { say: 'A második tag: S kettő mínusz S egy. S kettő az 12 mínusz 2, az 10. 10 mínusz 2, az 8.', show: sor('blue', '2', `${a(2)} = S<sub>2</sub> − S<sub>1</sub> = 10 − 2 = 8`) },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: az általános tag', steps: [
      { say: 'A tizedik: S tíz mínusz S kilenc. S tíz az 300 mínusz 10, az 290. S kilenc az 243 mínusz 9, az 234. A különbség 56.', show: sor('purple', '•', `${a(10)} = S<sub>10</sub> − S<sub>9</sub> = 290 − 234 = 56`) },
      { say: 'Általában: a n egyenlő S n mínusz S n mínusz egy. Beírom a két összeget: 3n négyzet mínusz n, mínusz zárójelben 3-szor n mínusz 1 a négyzeten, mínusz n mínusz 1.',
        show: [lev(a('n'), 'S<sub>n</sub> − S<sub>n−1</sub>', 'n ≥ 2', { tone: 'purple' }), lev('', `3${N('n')} − n − [3${N('(n − 1)')} − (n − 1)]`, null, { tone: 'purple' })] },
      { say: 'A szögletes zárójelben kibontva 3n négyzet mínusz 7n plusz 4 áll. Ezt kivonom: a 3n négyzet kiesik, és 6n mínusz 4 marad.',
        show: [lev('', `3${N('n')} − n − (3${N('n')} − 7n + 4)`, null, { tone: 'purple' }), lev(a('n'), '6n − 4', null, { tone: 'purple' })] },
      { say: 'Ez n egyenlő 1-re is jó: 6 mínusz 4, az 2. Ellenőrzés: a tizedik tag 60 mínusz 4, az 56.', show: [ELL(`6 · 1 − 4 = 2 = ${a(1)} ✓,      6 · 10 − 4 = 56 = ${a(10)} ✓`), valasz(`${a(1)} = <b>2</b>,   ${a(2)} = <b>8</b>,   ${a(10)} = <b>56</b>,   ${a('n')} = <b>6n − 4</b>`)] },
      { say: 'A tipikus hiba: a tizedik tagot S tízzel azonosítják. Az S tíz az első tíz tag összege, nem a tizedik tag!', show: jegyzet(`S<sub>10</sub> = 290 az első 10 tag <b>összege</b>; ${a(10)} = S<sub>10</sub> − S<sub>9</sub>`) },
    ] },
    // 16
    { kicker: '8. feladat', title: 'Ismétlődő sorozat', steps: [
      KARTYA('A nyolcadik a legnehezebb. Egy sorozat első tagja 2, a második 5, és minden további tag az előző tag és az azt megelőző tag különbsége. Mennyi a századik tag?',
        8, 3, GY, null, `Egy sorozatban ${a(1)} = 2, ${a(2)} = 5, és minden n ≥ 1 esetén   ${a('n+2')} = ${a('n+1')} − ${a('n')}.\nMennyi a sorozat 100. tagja?`),
      { say: 'Ki kell számolni 100 tagot? Nem! Írjunk fel néhányat: 5 mínusz 2, az 3. 3 mínusz 5, az mínusz 2. Mínusz 2 mínusz 3, az mínusz 5. Mínusz 5 mínusz mínusz 2, az mínusz 3.',
        show: sor('blue', '1', `${a(3)} = 3,   ${a(4)} = −2,   ${a(5)} = −5,   ${a(6)} = −3`) },
    ] },
    // 17
    { kicker: '8. feladat', title: '8. megoldás: 6 tagonként', steps: [
      { say: 'A következő: mínusz 3 mínusz mínusz 5, az 2. Utána 2 mínusz mínusz 3, az 5. Visszajött a 2 és az 5! Innentől minden ismétlődik, 6 tagonként.', show: [telj(A.abra('p', PER, 'a sorozat tagjai dobozokban')), cs('p', { mutat: ['d2+d3+d4+d5', 'd6', 'd7', 'k0+k1', 'k6+k7'] }), sor('purple', '2', `${a(7)} = 2,   ${a(8)} = 5   ⟶   6 tagonként ismétlődik`)] },
      { say: 'A 100-at 6-tal osztva 4 a maradék. Tehát a századik tag ugyanaz, mint a negyedik: mínusz 2.', show: sor('green', '3', `100 = 16 · 6 + 4   ⟶   ${a(100)} = ${a(4)} = −2`) },
      { say: 'Ellenőrzés: a tizedik tag is a negyedikkel egyezik, mert 10-nél is 4 a maradék. Számold ki: tényleg mínusz 2.', show: [ELL(`${a(10)} = ${a(4)} = −2 (10 = 6 + 4) ✓`), valasz(`${a(100)} = <b>−2</b>`)] },
      { say: 'Ugyanez a gondolat volt a 2021. októberi biztonsági őr feladatában is: azt a 3.1-es videóban oldottuk meg.', show: jegyzet('Ismétlődés ⟶ maradékos osztás (lásd a 3.1 videóban: 2021. okt. 9., a biztonsági őr)') },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Rekurziónál a negatív számot tedd zárójelbe, és figyelj a műveleti sorrendre.', show: sor('blue', '1', 'rekurzió: (−9) · (−2) = +18;   a szöveg sorrendje = a műveletek sorrendje') },
      { say: 'Tagja-e: a sorszám csak pozitív egész lehet. Ha tört jön ki, a szám nem tag.', show: sor('purple', '2', `tagja-e: ${a('n')} = c,   n pozitív egész?`) },
      { say: 'Képletkeresésnél mindig ellenőrizd az első tagokat.', show: sor('green', '3', 'képletkeresés: ellenőrzés n = 1, 2, 3-ra') },
      { say: 'Az összegből: a n egyenlő S n mínusz S n mínusz egy, és az első tag külön.', show: sor('amber', '4', `${a('n')} = S<sub>n</sub> − S<sub>n−1</sub>,   ${a(1)} = S<sub>1</sub>`) },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat és hét gyakorló feladat! Jöjjön a házi kihívás: az n négyzet mínusz 10n plusz 30 sorozatnak melyik a legkisebb tagja? És hányszor szerepel benne a 14?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `${a('n')} = ${N('n')} − 10n + 30.\na) Melyik a sorozat legkisebb tagja?\nb) Tagja-e a 14 a sorozatnak? Ha igen, hányadik tagja?` } },
      { say: 'Segítség: írd fel az első 8 tagot, vagy alakítsd teljes négyzetté! A b részben két pozitív egész gyök is lehet.', show: jegyzet(`Tipp: ${N('n')} − 10n + 30 = ${N('(n − 5)')} + 5`) },
      { say: 'A következő videóban jön a számtani sorozat. Ügyes voltál, szia!', show: eredmeny('Jöhet a számtani sorozat! 💪') },
    ] },
  ],
};
