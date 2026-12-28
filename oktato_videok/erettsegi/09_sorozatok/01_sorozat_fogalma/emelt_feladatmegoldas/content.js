// Érettségi · Emelt szint · 9. Sorozatok · 9.1 A sorozat fogalma, megadási módjai · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2025. máj. 3. a) (5 p), 2026. okt. 7. b) (2 p), 2024. máj. 5. b) (3 p), 2022. okt. 4. c) (5 p) – összesen 15 pont,
// a pontozás a javítási-értékelési útmutatókból; három saját, emelt szintű gyakorló feladat és a házi kihívás.
// Más altémának hagyva (9.5, határérték): 2020. okt. 6. c), 2026. okt. 7. a). A 2020. okt. 6. a)–b) a 4.1 E és a 4.3 E, a 2024. okt. 9. c) a 4.1 E
// feladatmegoldóban már szerepel. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak91.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak91');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;
const R = (i) => `R<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- ábrák ----
const SZOG = S.szalag(['a₁', 'a₁ + 2', 'a₁ + 5', 'a₁ + 9'], { rejt: [1, 2, 3], ny: ['+ 2', '+ 3', '+ 4'], s: 200 });
const GYOK = S.pontsor({ from: 0, to: 8, lo: -0.4, hi: 3.6, racs: true, xnev: 'n', ynev: 'aₙ', f: (n) => { let x = 0; for (let i = 1; i < n; i++) x = Math.sqrt(x + 6); return x; }, n2: 7, szin: 'kek',
  korlat: [{ k: 'L', y: 3, cimke: 'fixpont: 3' }] });
const GYOGY = S.pontsor({ from: 0, to: 10, lo: -20, hi: 290, lepesY: 50, racs: false, xnev: 'n', ynev: 'aₙ', f: (n) => 250 - 150 * Math.pow(0.6, n - 1), n2: 9, szin: 'lila',
  korlat: [{ k: 'L', y: 250, cimke: '250 mg' }, { k: 'H', y: 240, cimke: '240 mg', szin: 'piros', lent: true }] });

module.exports = {
  id: 'erettsegi_9_1_emelt_sorozat_fogalma_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'A sorozat fogalma – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad, hogyan bizonyítod a monotonitást és a korlátosságot. Most négy igazi emelt szintű érettségi feladat jön, ez 15 pont, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy egyenes a síkot 2 részre osztja, két metsző egyenes 4 részre, három egyenes legfeljebb 7 részre. Legfeljebb hány részre osztja a síkot 10 egyenes?',
      show: [{ t: 'iras', text: '1 egyenes: 2, 2 egyenes: 4, 3 egyenes: 7', at: 0.3 }, { t: 'iras', text: '10 egyenes: ?', at: 0.8 }] },
    { say: 'A választ az első feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz rekurzió egy négyszögben, monotonitás és korlátosság bizonyítása, legnagyobb tag, indukció, és egy gyógyszeres modell.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rekurzió', szo: 'rekurzió' }, { html: 'Monotonitás, korlátosság', szo: 'korlátosság' },
        { html: 'Legnagyobb tag', szo: 'legnagyobb' }, { html: 'Indukció', szo: 'indukció' }, { html: 'Szöveges modell', szo: 'gyógyszeres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.1', title: 'A sorozat fogalma – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Rekurzió egy négyszögben', steps: [
      KARTYA('Az első 2025 májusából, 5 pontért. Egy sorozat tagjaira n legalább 2 esetén a n egyenlő a n mínusz egy plusz n. Egy négyszög belső szögei fokban a egy, a kettő, a három és a négy. Határozd meg a négyszög belső szögeit!',
        1, 1, '2025. május · emelt, I. rész, 3. a)', 5, `Az {${a('n')}} sorozat tagjaira n ≥ 2 esetén az   ${a('n')} = ${a('n−1')} + n   összefüggés teljesül.\nEgy négyszög belső szögei (fokban mérve) ${a(1)}, ${a(2)}, ${a(3)} és ${a(4)}.\nHatározza meg a négyszög belső szögeinek nagyságát!`),
      { say: 'Az első tagot nem ismerjük, de mindent kifejezhetünk vele. A szabály: a következő tag az előző, plusz a saját sorszáma.', show: sor('blue', '1', `${a('n')} = ${a('n−1')} + n:   a tag sorszámát adjuk hozzá az előzőhöz`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: minden az első tagból', steps: [
      { say: 'A második tag: a egy plusz 2. A harmadik: ehhez jön 3, vagyis a egy plusz 5. A negyedik: még 4, vagyis a egy plusz 9.',
        show: [telj(A.abra('sz', SZOG, 'a négy szög dobozokban: a egy, a egy plusz 2, plusz 5, plusz 9')), cs('sz', { mutat: ['y0', 'd1', 'y1', 'd2', 'y2', 'd3'] }), sor('blue', '•', `${a(2)} = ${a(1)} + 2,   ${a(3)} = ${a(1)} + 5,   ${a(4)} = ${a(1)} + 9`)] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: az egyenlet', steps: [
      { say: 'A négyszög belső szögeinek összege 360 fok. Összeadom a négy szöget: 4a egy plusz 16 egyenlő 360.', show: [lev(`${a(1)} + ${a(2)} + ${a(3)} + ${a(4)}`, '360', 'beírás, összevonás', { tone: 'purple' }), lev(`4${a(1)} + 16`, '360', '− 16', { tone: 'purple' })] },
      { say: 'Kivonok 16-ot: 4a egy egyenlő 344. Osztok 4-gyel: a egy egyenlő 86.', show: [lev(`4${a(1)}`, '344', ': 4', { tone: 'purple' }), lev(a(1), '86', null, { tone: 'purple' })] },
      { say: 'A szögek: 86, 88, 91 és 95 fok. Ellenőrzés: az összegük 360.', show: [valasz('<b>86°, 88°, 91° és 95°</b>'), ELL('86 + 88 + 91 + 95 = 360 ✓')] },
      { say: 'A pontozás: a második tag 1 pont, a harmadik és a negyedik 1 pont, az egyenlet 1, az első tag 1, a négy szög 1 pont.', show: pontok(`${a(2)}: 1 + ${a(3)}, ${a(4)}: 1 + 4${a(1)} + 16 = 360: 1 + ${a(1)} = 86: 1 + a négy szög: 1`) },
      { say: 'A tipikus hiba: a harmadik taghoz a egy plusz 3-at írnak. A 3-at a második taghoz kell adni, nem az elsőhöz!', show: jegyzet(`${a(3)} = ${a(2)} + 3 = ${a(1)} + 2 + 3,   nem ${a(1)} + 3!`) },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: egyenesek a síkon', steps: [
      { say: 'És itt a videó eleji kérdés! Legfeljebb hány részre osztja a síkot 10 egyenes? Legyen R n a részek száma n egyenesnél.', show: sor('blue', '❓', `${R(1)} = 2,   ${R(2)} = 4,   ${R(3)} = 7,   …,   ${R(10)} = ?`) },
      { say: 'Ha behúzzuk az n plusz egyedik egyenest, az a régi n egyenest n pontban metszi. Ezek a pontok n plusz 1 darabra vágják, és minden darab egy régi részt kettévág.', show: sor('purple', '1', `az új egyenes n metszéspont ⟶ n + 1 darab ⟶ n + 1 új rész:      ${R('n+1')} = ${R('n')} + (n + 1)`) },
      { say: 'Ez ugyanaz a típus, mint az előző feladat! Lépkedjünk: 2, 4, 7, 11, 16, 22, 29, 37, 46, 56.', show: sor('purple', '2', '2,   4,   7,   11,   16,   22,   29,   37,   46,   <b>56</b>') },
      { say: 'Tíz egyenes legfeljebb 56 részre osztja a síkot.', show: valasz(`${R(10)} = <b>56</b>`) },
      { say: 'Zárt alakban: R n egyenlő 1 plusz n-szer n plusz 1 per 2. Ehhez az 1-től n-ig terjedő összeg kell, amit az 1.4-es emelt videóban indukcióval bizonyítottunk.', show: [ELL(`${R('n')} = 1 + ${tort('n(n + 1)', 2)}:   ${R(10)} = 1 + 55 = 56 ✓`)] },
    ] },
    // 6
    { kicker: '2. feladat', title: 'Korlátos, csökkenő, de nem nullához tart', steps: [
      KARTYA('A második 2026 októberéből, 2 pontért. H a nullához tartó sorozatok halmaza, K a korlátos, M a szigorúan monoton csökkenő sorozatoké. Adj meg egy sorozatot, amely benne van K és M metszetében, de nincs benne H-ban!',
        2, 2, '2026. október · emelt, II. rész, 7. b)', 2, `Legyen az U alaphalmaz a valós számsorozatok halmaza, és\nH = {sorozatok, amelyeknek a határértéke 0},   K = {korlátos sorozatok},   M = {szigorúan monoton csökkenő sorozatok}.\nHozzárendelési szabályával adjon meg egy olyan d<sub>n</sub> sorozatot, amely a <b>(K ∩ M) \\ H</b> halmazba tartozik!`),
      { say: 'Három dolog kell: legyen korlátos, szigorúan csökkenő, és ne a nullához tartson. Az 1 per n majdnem jó: csökkenő és korlátos, de a nullához tart. Toljuk el 1-gyel!',
        show: sor('blue', '1', `${tort(1, 'n')}: csökkenő, korlátos, de 0-hoz tart   ⟶   toljuk el:   d<sub>n</sub> = 1 + ${tort(1, 'n')}`) },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: egy jó példa', steps: [
      { say: 'Az 1 plusz 1 per n szigorúan csökken, 1 és 2 között van, tehát korlátos, és az 1-hez tart, nem a nullához.', show: sor('green', '2', `2,   1,5,   1,33, …:   szig. csökkenő;   1 &lt; d<sub>n</sub> ≤ 2;   határértéke 1 ≠ 0`) },
      { say: 'Ez egy jó válasz, de sok más is jó, például 5 plusz 1 per n is.', show: [valasz(`pl.   d<sub>n</sub> = 1 + ${tort(1, 'n')}`), pontok('megfelelő sorozat 2 pont (ha a három tulajdonságból kettő teljesül: 1 pont)')] },
      { say: 'Gyakori hiba: a mínusz 1 per n. Ez a nullához tart, ráadásul nő!', show: jegyzet(`−${tort(1, 'n')}: növekvő, és 0-hoz tart – kétszeresen rossz!`) },
    ] },
    // 8
    { kicker: '3. feladat', title: 'Szigorúan monoton csökkenő', steps: [
      KARTYA('A harmadik 2024 májusából, 3 pontért. Igazold, hogy az n plusz 4 per n sorozat szigorúan monoton csökkenő!',
        3, 2, '2024. május · emelt, II. rész, 5. b)', 3, `Adott az   ${a('n')} = ${tort('n + 4', 'n')}   sorozat.\nIgazolja, hogy az {${a('n')}} sorozat szigorúan monoton csökkenő!`),
      { say: 'Bontsuk szét a törtet: n per n az 1, marad 4 per n. Tehát a n egyenlő 1 plusz 4 per n.', show: sor('blue', '1', `${a('n')} = ${tort('n + 4', 'n')} = 1 + ${tort(4, 'n')}`) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: két úton', steps: [
      { say: 'Az n szigorúan nő, ezért az 1 per n szigorúan csökken. Akkor a 4 per n is, és az 1 plusz 4 per n is szigorúan csökken.', show: sor('purple', '2', `n nő ⟶ ${tort(1, 'n')} szigorúan csökken ⟶ ${tort(4, 'n')} és 1 + ${tort(4, 'n')} is`) },
      { say: 'Ugyanez különbséggel: a n plusz egy mínusz a n egyenlő 4 per n plusz 1 mínusz 4 per n, vagyis mínusz 4 per n-szer n plusz 1. Ez negatív.', show: sor('green', '3', `${a('n+1')} − ${a('n')} = ${tort(4, 'n + 1')} − ${tort(4, 'n')} = ${tort(-4, 'n(n + 1)')} &lt; 0 ✓`) },
      { say: 'Mindkét út 3 pont. Az első úton: szétbontás 1 pont, az 1 per n csökken 1 pont, a következtetés 1 pont.', show: [valasz('Az {aₙ} sorozat <b>szigorúan monoton csökkenő</b>.'), pontok(`1 + ${tort(4, 'n')}: 1 + ${tort(1, 'n')} csökken: 1 + következtetés: 1`)] },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Monoton, korlátos, határérték', steps: [
      KARTYA('A negyedik 2022 októberéből, 5 pontért. Adott a 2 plusz 2 pi n per n sorozat. Igazold, hogy szigorúan monoton csökkenő és korlátos, és add meg a határértékét!',
        4, 2, '2022. október · emelt, I. rész, 4. c)', 5, `Adott az   ${a('n')} = ${tort('2 + 2πn', 'n')}   sorozat (n ∈ <b>N</b><sup>+</sup>).\nIgazolja, hogy ez a sorozat szigorúan monoton csökkenő és korlátos, és adja meg a sorozat határértékét!`),
      { say: 'Ugyanaz a trükk: bontsuk szét! 2 per n, plusz 2 pi n per n, ami 2 pi.', show: sor('blue', '1', `${a('n')} = ${tort(2, 'n')} + 2π`) },
      { say: 'A 2 per n szigorúan csökken, a 2 pi állandó. Így az összeg is szigorúan monoton csökkenő.', show: sor('purple', '2', `${tort(2, 'n')} szigorúan csökken, 2π állandó ⟶ ${a('n')} szigorúan csökkenő`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: korlát és határérték', steps: [
      { say: 'Korlátosság: a sorozat csökken, ezért az első tag felső korlát, 2 plusz 2 pi. Alulról is korlátos, mert minden tag pozitív, a 0 alsó korlát.', show: sor('blue', '3', `felső korlát: ${a(1)} = 2 + 2π;      alsó korlát: 0 (minden tag pozitív)`) },
      { say: 'Pontosabban: minden tag nagyobb 2 pi-nél, hiszen a 2 per n pozitív. A 2 pi is alsó korlát.', show: sor('purple', '4', `2π &lt; ${a('n')} ≤ 2 + 2π`) },
      { say: 'Határérték: a 2 per n a nullához tart, így a sorozat a 2 pi-hez. A határértékről a 9.5-ös videóban tanulsz részletesen.', show: sor('green', '5', `${tort(2, 'n')} ⟶ 0,   ezért   ${a('n')} ⟶ 0 + 2π = 2π`) },
      { say: 'A sorozat szigorúan csökkenő, korlátos, és a határértéke 2 pi.', show: valasz('szigorúan csökkenő, korlátos (2π &lt; aₙ ≤ 2 + 2π),   határérték: <b>2π</b>') },
      { say: 'A pontozás: szétbontás 1, monotonitás 1, korlátosság 1, a 2 per n határértéke 1, a végeredmény 1 pont.', show: telj(pontok(`${tort(2, 'n')} + 2π: 1 + szig. csökkenő: 1 + korlátos: 1 + ${tort(2, 'n')} ⟶ 0: 1 + határérték 2π: 1`)) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'A legnagyobb tag', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. Melyik a legnagyobb tagja az n per n négyzet plusz 20 sorozatnak?',
        5, 2, GY, null, `Határozd meg az   ${a('n')} = ${tort('n', N('n') + ' + 20')}   sorozat legnagyobb tagját!`),
      { say: 'Az ötlet: osszuk el a számlálót és a nevezőt n-nel! Így a n egyenlő 1 per n plusz 20 per n. A tört akkor a legnagyobb, ha a nevező a legkisebb.', show: sor('blue', '1', `${a('n')} = ${tort(1, 'n + ' + tort(20, 'n'))}   ⟶   a nevező, n + ${tort(20, 'n')}, legyen a lehető legkisebb`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: két egész között', steps: [
      { say: 'A számtani és mértani közép közötti egyenlőtlenség szerint n plusz 20 per n legalább 2-szer gyök 20. Egyenlőség akkor lenne, ha n egyenlő gyök 20, ez körülbelül 4,47.', show: sor('purple', '2', `n + ${tort(20, 'n')} ≥ 2√20,   egyenlőség: n = √20 ≈ 4,47   (nem egész)`) },
      { say: 'n csak egész lehet. Nézzük a két szomszédot! n egyenlő 4: 4 plusz 5, az 9. n egyenlő 5: 5 plusz 4, az is 9.', show: sor('purple', '3', `n = 4:   4 + 5 = 9;      n = 5:   5 + 4 = 9`) },
      { say: 'De miért nem lehet más n jobb? Mert az n plusz 20 per n függvény a gyök 20-ig csökken, utána nő. Így a két szomszédos egész között van a minimum.', show: sor('blue', '4', `x + ${tort(20, 'x')}: csökken √20-ig, utána nő ⟶ csak n = 4 és n = 5 jöhet szóba`) },
      { say: 'A legnagyobb tag tehát a negyedik és az ötödik, mindkettő egy kilenced.', show: valasz(`legnagyobb tag:   ${a(4)} = ${a(5)} = ${tort(1, 9)}`) },
      { say: 'Ellenőrzés a szomszédokkal: a harmadik tag 3 per 29, a hatodik 6 per 56. Mindkettő kisebb egy kilencednél.', show: ELL(`${a(3)} = ${tort(3, 29)} ≈ 0,103,   ${a(6)} = ${tort(6, 56)} ≈ 0,107 &lt; ${tort(1, 9)} ≈ 0,111 ✓`) },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Gyökös rekurzió', steps: [
      KARTYA('A hatodik gyakorló feladat: a egy egyenlő 0, és a n plusz egy egyenlő gyök alatt a n plusz 6. Igazold, hogy minden tag kisebb 3-nál, és a sorozat szigorúan nő!',
        6, 3, GY, null, `${a(1)} = 0,      ${a('n+1')} = √(${a('n')} + 6)   (n ≥ 1).\nIgazold teljes indukcióval, hogy 0 ≤ ${a('n')} &lt; 3 minden n-re, és hogy a sorozat szigorúan monoton növekvő!`),
      { say: 'Az első tagok: 0, gyök 6, ami 2,45, aztán 2,91, 2,98. Közelednek a 3-hoz.',
        show: [GR('g', GYOK, 'a sorozat pontjai a 3-as vonal alatt közelednek'), cs('g', { mutat: [S.mind('p', 1, 7), 'L+Lc'] }), sor('blue', '•', `0;   √6 ≈ 2,45;   2,91;   2,98; …`)] },
      { say: 'Nézzük meg a fixpontot is: L egyenlő gyök alatt L plusz 6, ahol L nemnegatív. Négyzetre emelek, aztán nullára rendezek: L négyzet mínusz L mínusz 6 egyenlő 0.', show: [lev('L', '√(L + 6)', `( )<sup>2</sup>,  L ≥ 0`), lev(N('L'), 'L + 6', '− L − 6'), lev(`${N('L')} − L − 6`, '0')] },
      { say: 'A gyökök a 3 és a mínusz 2. A mínusz 2 nem jó, mert L nemnegatív. A fixpont tehát a 3.', show: [lev('L<sub>1</sub>', '3'), lev('L<sub>2</sub>', '−2', 'nem jó: L ≥ 0')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: indukció, majd monotonitás', steps: [
      { say: 'Kezdőlépés: a egy egyenlő 0, ez legalább 0 és kisebb 3-nál.', show: sor('green', '1', `n = 1:   0 ≤ ${a(1)} = 0 &lt; 3 ✓`) },
      { say: 'Indukciós lépés: ha a k legalább 0 és kisebb 3-nál, akkor a k plusz 6 legalább 6 és kisebb 9-nél. A gyöke legalább gyök 6, ami pozitív, és kisebb 3-nál.', show: sor('purple', '2', `0 ≤ ${a('k')} &lt; 3 ⟶ 6 ≤ ${a('k')} + 6 &lt; 9 ⟶ 0 &lt; √6 ≤ ${a('k+1')} &lt; 3 ✓`) },
      { say: 'Tehát minden tag 0 és 3 között van. Most a monotonitás. A tagok nemnegatívak, ezért elég a négyzeteket összehasonlítani. A különbségük a n plusz 6 mínusz a n négyzet, szorzattá alakítva 3 mínusz a n-szer 2 plusz a n.',
        show: [lev(`${N(a('n+1'))} − ${N(a('n'))}`, `${a('n')} + 6 − ${N(a('n'))}`, 'szorzattá alakítás'), lev('', `(3 − ${a('n')})(2 + ${a('n')})`)] },
      { say: 'A 3 mínusz a n pozitív, mert a n kisebb 3-nál. A 2 plusz a n is pozitív. A szorzat pozitív, tehát a n plusz egy nagyobb, mint a n.', show: sor('green', '3', `(3 − ${a('n')}) &gt; 0,   (2 + ${a('n')}) &gt; 0   ⟶   ${a('n+1')} &gt; ${a('n')}`) },
      { say: 'A sorozat tehát korlátos, 0 és 3 között van, és szigorúan monoton növekvő.', show: valasz(`0 ≤ ${a('n')} &lt; 3   és   <b>szigorúan növekvő</b>`) },
      { say: 'Vigyázz: a négyzetekből csak azért következtethetünk, mert a tagok nemnegatívak. Ezt is írd le!', show: jegyzet(`${N(a('n+1'))} &gt; ${N(a('n'))} ⟶ ${a('n+1')} &gt; ${a('n')}   csak nemnegatív tagoknál!`) },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Gyógyszer a szervezetben', steps: [
      KARTYA('A hetedik, a legnehezebb gyakorló feladat. Egy beteg minden reggel 100 milligramm gyógyszert vesz be. A szervezete egy nap alatt a gyógyszer 40 százalékát lebontja. Legyen a n a gyógyszer mennyisége közvetlenül az n-edik bevétel után. a) Add meg a rekurziót és a zárt alakot! b) Hányadik bevétel után lesz először több 240 milligrammnál?',
        7, 3, GY, null, 'Egy beteg minden reggel <b>100 mg</b> gyógyszert vesz be. A szervezete egy nap alatt a benne lévő gyógyszer <b>40%-át</b> lebontja.\nLegyen a<sub>n</sub> a gyógyszer mennyisége (mg) közvetlenül az n-edik bevétel után.\na) Add meg a sorozatot rekurzióval és zárt alakban!      b) Hányadik bevétel után lesz először több 240 mg-nál?'),
      { say: 'Az első bevétel után 100 milligramm van. Egy nap alatt 60 százaléka marad, aztán jön az új 100. Tehát a n plusz egy egyenlő 0,6-szor a n plusz 100.', show: sor('blue', '1', `${a(1)} = 100,      ${a('n+1')} = 0,6 · ${a('n')} + 100`) },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. a): rekurzióból zárt alak', steps: [
      { say: 'A fixpont: c egyenlő 0,6c plusz 100. Kivonok 0,6c-t: 0,4c egyenlő 100. Osztok 0,4-del: c egyenlő 250.',
        show: [GR('y', GYOGY, 'a gyógyszer mennyiségének pontjai, a 250-es vonal alatt közelednek'), cs('y', { mutat: [S.mind('p', 1, 9), 'L+Lc'] }), lev('c', '0,6c + 100', '− 0,6c'), lev('0,4c', '100', ': 0,4'), lev('c', '250')] },
      { say: 'A b n egyenlő a n mínusz 250 mértani sorozat, a hányadosa 0,6, az első tagja 100 mínusz 250, az mínusz 150.', show: sor('blue', '•', `${b('n')} = ${a('n')} − 250:   ${b(1)} = −150,   ${b('n')} = −150 · ${K('0,6', 'n−1')}`) },
      { say: 'Zárt alakban: a n egyenlő 250 mínusz 150-szer 0,6 az n mínusz egyediken. Ellenőrzés: a kettő 250 mínusz 90, az 160, és a rekurzióból is 60 plusz 100.', show: [eredmeny(`${a('n')} = 250 − 150 · ${K('0,6', 'n−1')}`), telj(ELL(`${a(2)} = 250 − 90 = 160 = 0,6 · 100 + 100 ✓`))] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. b): mikor lesz több 240 mg-nál?', steps: [
      { say: 'A b rész: 250 mínusz 150-szer 0,6 az n mínusz egyediken nagyobb 240-nél. Kivonok 250-et: a jobb oldalon mínusz 10 lesz.', show: [lev(`250 − 150 · ${K('0,6', 'n−1')}`, '240', '− 250', { jel: '&gt;' }), lev(`−150 · ${K('0,6', 'n−1')}`, '−10', ': (−150),  a jel megfordul', { jel: '&gt;' })] },
      { say: 'Osztok mínusz 150-nel, ezért a jel megfordul: 0,6 az n mínusz egyediken kisebb egy tizenötödnél. Veszem mindkét oldal tízes alapú logaritmusát. Az lg szigorúan nő, a jel marad.', show: [lev(K('0,6', 'n−1'), tort(1, 15), 'mindkét oldal lg-ja', { jel: '&lt;' }), lev('(n − 1) · lg 0,6', `lg ${tort(1, 15)}`, ': lg 0,6 &lt; 0,  a jel megfordul', { jel: '&lt;' })] },
      { say: 'A kitevő lejött szorzónak. Osztok lg 0,6-del. Vigyázz, ez negatív, ezért fordul a jel! n mínusz 1 nagyobb, mint kb. 5,3. Hozzáadok 1-et: n nagyobb, mint kb. 6,3. Az n egész, tehát legalább 7.', show: [lev('n − 1', '5,3', '+ 1   (kerekítve)', { jel: '&gt;' }), lev('n', '6,3', 'n egész, tehát n ≥ 7', { jel: '&gt;' })] },
      { say: 'A hetedik bevétel után lesz először több 240 milligrammnál. Ellenőrzés: a hatodik után 238,3, a hetedik után 243 milligramm.', show: [valasz('b) a <b>7.</b> bevétel után'), ELL(`${a(6)} ≈ 238,3 &lt; 240,   ${a(7)} ≈ 243,0 &gt; 240 ✓`)] },
    ] },
    // 19
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Tört alakú sorozatnál bontsd szét a törtet: a monotonitás, a korlát és a határérték is leolvasható.', show: sor('blue', '1', `${tort('n + 4', 'n')} = 1 + ${tort(4, 'n')},      ${tort('2 + 2πn', 'n')} = ${tort(2, 'n')} + 2π`) },
      { say: 'Rekurzív sorozatnál: fixpont, indukció a korlátra, és abból a monotonitás.', show: sor('purple', '2', 'rekurzió: fixpont ⟶ indukció (korlát) ⟶ monotonitás') },
      { say: 'Ha ismeretlen az első tag, fejezz ki mindent vele, és keress egy egyenletet.', show: sor('green', '3', `ismeretlen ${a(1)}: minden tag ${a(1)}-gyel, aztán egyenlet`) },
      { say: 'És mindig nézd meg, milyen előjelű a tag, mielőtt hányadossal vagy négyzettel dolgozol.', show: sor('amber', '4', 'hányados, négyzetre emelés: csak pozitív (nemnegatív) tagoknál!') },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 15 pont, és három gyakorló feladat! Jöjjön a házi kihívás: a egy egyenlő 1, és a n plusz egy egyenlő a n per 1 plusz a n. Számold ki az első tagokat, sejtsd meg a képletet, és igazold teljes indukcióval!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `${a(1)} = 1,      ${a('n+1')} = ${tort(a('n'), '1 + ' + a('n'))}.\nSzámítsd ki az első négy tagot, sejtsd meg az ${a('n')} képletét, és igazold teljes indukcióval!` } },
      { say: 'Segítség: az első tagok 1, egy ketted, egy harmad. Látod már?', show: jegyzet(`Tipp: 1,   ${tort(1, 2)},   ${tort(1, 3)},   … ⟶   ${a('n')} = ?`) },
      { say: 'A következő videóban jön a számtani sorozat. Ügyes voltál, szia!', show: eredmeny('Jöhet a számtani sorozat! 💪') },
    ] },
  ],
};
