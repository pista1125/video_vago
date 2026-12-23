// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2 Egyenletrendszerek · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok (8 feladat, 50 pont), a pontozás a javítási-értékelési útmutatókból; a házi kihívás is hivatalos (2024. okt. 16. a)).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const R = (...L) => `<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="font-size:1.9em;line-height:1;margin-right:.1em">{</span><span style="display:inline-flex;flex-direction:column;line-height:1.15">${L.map((l) => `<span>${l}</span>`).join('')}</span></span>`;

// ---- 7. feladat: a két telek kétféle elrendezése, vastag vonal = kerítés; kulcsok: k1 (rövidebb oldalukkal), k2 (hosszabb oldalukkal) ----
const KER = A.TON.red, TB = 230, TA = 74;
const telek = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${A.C.zold}" fill-opacity="0.55"/>`;
const TELEK = A.svg(1000, 300,
  A.resz('k1', telek(40, 70, TB, TA) + telek(40 + TB, 70, TB, TA)
    + `<path d="M${40 + TB} 70V${70 + TA}" stroke="${A.VON}" stroke-width="3" stroke-dasharray="10 8"/>`
    + `<rect x="40" y="70" width="${2 * TB}" height="${TA}" fill="none" stroke="${KER}" stroke-width="8"/>`
    + A.tx(40 + TB / 2, 42, 'b', 44, { c: A.TON.blue }) + A.tx(40 + 1.5 * TB, 42, 'b', 44, { c: A.TON.blue }) + A.tx(18, 70 + TA / 2, 'a', 44, { c: A.TON.purple })
    + A.tx(40 + TB, 200, '2a + 4b = 228', 46, { c: KER }))
  + A.resz('k2', telek(640, 40, TB, TA) + telek(640, 40 + TA, TB, TA)
    + `<path d="M640 ${40 + TA}H${640 + TB}" stroke="${A.VON}" stroke-width="3" stroke-dasharray="10 8"/>`
    + `<rect x="640" y="40" width="${TB}" height="${2 * TA}" fill="none" stroke="${KER}" stroke-width="8"/>`
    + A.tx(640 + TB / 2, 18, 'b', 44, { c: A.TON.blue }) + A.tx(618, 40 + TA / 2, 'a', 44, { c: A.TON.purple }) + A.tx(618, 40 + 1.5 * TA, 'a', 44, { c: A.TON.purple })
    + A.tx(640 + TB / 2, 240, '4a + 2b = 156', 46, { c: KER }), true), 1000);

module.exports = {
  id: 'erettsegi_6_2_egyenletrendszerek_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Egyenletrendszerek – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad, hogyan oldasz meg egy egyenletrendszert. Most nyolc igazi érettségi feladaton gyakorolunk, ez összesen 50 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy tolltartó és egy toll együtt 1100 forint. A tolltartó 1000 forinttal drágább, mint a toll. Mennyibe kerül a toll? Gyorsan, fejben!',
      show: [{ t: 'iras', text: '✏️ + tolltartó = 1100 Ft', at: 0.15 }, { t: 'iras', text: '1000 Ft-tal drágább', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha azt mondtad, hogy 100 forint, akkor érdemes megnézned a választ a harmadik feladat után! Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül.',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz tiszta egyenletrendszer, árak és jegyek, taxi, arányok, és egy telek kerítéssel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Számpárok', szo: 'tiszta' }, { html: 'Árak, jegyek', szo: 'árak' },
        { html: 'Taxi, arányok', szo: 'taxi' }, { html: 'Telek, kerítés', szo: 'telek' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2', title: 'Egyenletrendszerek – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Behelyettesítés', steps: [
      { say: 'Oldd meg az egyenletrendszert a valós számpárok halmazán: 2x plusz y egyenlő 7, és 3x mínusz 7y egyenlő 36! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 1, '2021. május · II. rész, 13. b)', 6, `Oldja meg az alábbi egyenletrendszert a valós számpárok halmazán!\n${R('2x + y = 7', '3x − 7y = 36')}`)), telj(SZUNET().show)] },
      { say: 'Az első egyenletben az y együtthatója 1, tehát behelyettesítés. y egyenlő 7 mínusz 2x, és ezt zárójelben beírom a másodikba.',
        show: sor('blue', '1', 'y = 7 − 2x   ⟶   3x − 7 · (7 − 2x) = 36') },
      { say: 'A zárójel felbontása: mínusz 49 plusz 14x. Így 17x mínusz 49 egyenlő 36, 17x egyenlő 85, x egyenlő 5. Ebből y egyenlő 7 mínusz 10, az mínusz 3.',
        show: sor('purple', '2', '17x − 49 = 36 ⟶ 17x = 85 ⟶ x = 5,   y = 7 − 10 = −3') },
      { say: 'Ellenőrzés: 10 mínusz 3 az 7, és 15 plusz 21 az 36.', show: sor('green', '✓', 'Ellenőrzés: (5; −3) → 10 − 3 = 7 ✓   15 + 21 = 36 ✓') },
      { say: 'A megoldás az 5, mínusz 3 számpár. Ez 6 pont, és az ellenőrzés is egy pont!', show: [valasz('(x; y) = <b>(5; −3)</b>'),
        pontok('y kifejezése 1 + behelyettesítés 1 + 17x − 49 = 36: 1 + x 1 + y 1 + ellenőrzés 1')] },
      { say: 'A tipikus hiba: mínusz 7-szer mínusz 2x helyett mínusz 14x kerül a papírra. A zárójel előtti mínusz minden tagra hat!', show: jegyzet('−7 · (7 − 2x) = −49 <b>+ 14x</b>') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Tizedes együtthatók', steps: [
      { say: 'Oldd meg a valós számpárok halmazán: x plusz y egyenlő 1, és 0,7x plusz 0,2y egyenlő x! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, '2022. május · II. rész, 13. b)', 6, `Oldja meg az alábbi egyenletrendszert a valós számpárok halmazán!\n${R('x + y = 1', '0,7x + 0,2y = x')}`)), telj(SZUNET().show)] },
      { say: 'Ne ijedj meg a tizedes törtektől! Az elsőből y egyenlő 1 mínusz x. Beírva a másodikba: 0,7x plusz 0,2 mínusz 0,2x egyenlő x.',
        show: sor('blue', '1', 'y = 1 − x   ⟶   0,7x + 0,2 · (1 − x) = x   ⟶   0,7x + 0,2 − 0,2x = x') },
      { say: 'Összevonva: 0,5x plusz 0,2 egyenlő x, tehát 0,2 egyenlő 0,5x. x egyenlő 0,4, és y egyenlő 0,6.', show: sor('purple', '2', '0,2 = 0,5x   ⟶   x = 0,4,   y = 0,6') },
      { say: 'Ellenőrzés: 0,4 meg 0,6 az 1. A második: 0,28 meg 0,12 az 0,4, és ez éppen x.', show: sor('green', '✓', 'Ellenőrzés: 0,4 + 0,6 = 1 ✓   0,28 + 0,12 = 0,4 = x ✓') },
      { say: 'A megoldás a 0,4, 0,6 számpár.', show: [valasz('(x; y) = <b>(0,4; 0,6)</b>'), pontok('y kifejezése 1 + behelyettesítés 1 + 0,2 = 0,5x: 1 + x 1 + y 1 + ellenőrzés 1')] },
      { say: 'Ha félsz a tizedes törtektől, szorozd meg a második egyenletet 10-zel: 7x plusz 2y egyenlő 10x. Ugyanoda jutsz.', show: jegyzet('Tizedes tört? · 10:   7x + 2y = 10x   ⟶   2y = 3x') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Almalé és baracklé', steps: [
      { say: 'Egy étteremben 3 deci almalé és 5 deci baracklé 1010 forint, 5 deci almalé és 3 deci baracklé 990 forint. Mennyibe kerül egy deci almalé, és mennyibe egy deci baracklé? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 2, '2024. május · II. rész, 15. a)', 6, 'Egy étteremben az üdítőitalok árát deciliterenként adják meg. Tudjuk, hogy 3 dl almalé és 5 dl baracklé összesen 1010 Ft-ba, 5 dl almalé és 3 dl baracklé pedig 990 Ft-ba kerül.\nMennyibe kerül egy dl almalé, és mennyibe egy dl baracklé?')), telj(SZUNET().show)] },
      { say: 'Legyen a egy deci almalé, b egy deci baracklé ára forintban. A két egyenlet: 3a plusz 5b egyenlő 1010, és 5a plusz 3b egyenlő 990.',
        show: sor('blue', '1', `a: 1 dl almalé,  b: 1 dl baracklé (Ft)      ${R('3a + 5b = 1010', '5a + 3b = 990')}`) },
      { say: 'Az a és a b is ugyanúgy szerepel, csak felcserélve: 3 és 5, illetve 5 és 3. Ezt érdemes kihasználni!', show: jegyzet('Az együtthatók felcserélve ismétlődnek: 3, 5 és 5, 3.') },
    ] },
    // 5
    { kicker: '3. feladat', title: '3. megoldás: összeg és különbség', steps: [
      { say: 'Itt egy szép trükk: add össze a két egyenletet! 8a plusz 8b egyenlő 2000, tehát a plusz b egyenlő 250.',
        show: [sor('blue', '1', `${R('3a + 5b = 1010', '5a + 3b = 990')}`), sor('purple', '2', 'összeadva:   8a + 8b = 2000   ⟶   a + b = 250')] },
      { say: 'Most vond ki a másodikat az elsőből: 2b mínusz 2a egyenlő 20, tehát b mínusz a egyenlő 10. A baracklé 10 forinttal drágább.', show: sor('purple', '3', 'kivonva:   2b − 2a = 20   ⟶   b − a = 10') },
      { say: 'Az összeg 250, a különbség 10: b egyenlő 130, a egyenlő 120. Ellenőrzés: 360 meg 650 az 1010, és 600 meg 390 az 990.',
        show: sor('green', '✓', 'a = 120, b = 130      Ellenőrzés: 360 + 650 = 1010 ✓   600 + 390 = 990 ✓') },
      { say: 'Egy deci almalé 120, egy deci baracklé 130 forint. Ez 6 pont.', show: [valasz('1 dl almalé <b>120 Ft</b>,   1 dl baracklé <b>130 Ft</b>'),
        pontok('6 pont. Az útmutató a behelyettesítést és ezt az összeadásos utat is elfogadja; az ellenőrzés 1 pont.')] },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a toll ára', steps: [
      { say: 'És itt a videó eleji kérdés! A tolltartó és a toll együtt 1100 forint, a tolltartó 1000 forinttal drágább. Mennyi a toll?', show: sor('blue', '❓', 'tolltartó + toll = 1100 Ft,   tolltartó 1000 Ft-tal drágább') },
      { say: 'A gyors válasz 100 forint. De akkor a tolltartó 1100 lenne, és együtt 1200 forint. Ez nem jó!', show: sor('red', '✗', 'toll 100 Ft ⟶ tolltartó 1100 Ft ⟶ együtt 1200 Ft ✗') },
      { say: 'Írjuk fel rendszerrel! t a tolltartó, x a toll ára. t plusz x egyenlő 1100, t mínusz x egyenlő 1000.', show: sor('purple', '1', `${R('t + x = 1100', 't − x = 1000')}`) },
      { say: 'Kivonva a második egyenletet az elsőből: 2x egyenlő 100, x egyenlő 50. A tolltartó 1050 forint.', show: sor('purple', '2', '2x = 100 ⟶ x = 50,   t = 1050') },
      { say: 'Ellenőrzés: 1050 meg 50 az 1100, és a különbségük 1000.', show: sor('green', '✓', 'Ellenőrzés: 1050 + 50 = 1100 ✓   1050 − 50 = 1000 ✓') },
      { say: 'A toll tehát 50 forint. Ugye milyen könnyű volt elhamarkodni? Ezért kell felírni, és ezért kell ellenőrizni.', show: valasz('A toll <b>50 Ft</b>, a tolltartó 1050 Ft.') },
    ] },
    // 7
    { kicker: '4. feladat', title: 'Alapdíj és kilométerdíj', steps: [
      { say: 'Egy kisvárosban a taxi viteldíja alapdíjból és kilométerdíjból áll. Gergő egy 6,5 kilométeres útért 2825, egy 10,4 kilométeresért 4190 forintot fizetett. Mennyi az alapdíj és a kilométerdíj? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(4, 2, '2021. október · II. rész, 13. d)', 5, 'Egy másik kisvárosban a taxis utazás viteldíja szintén alapdíjból és kilométerdíjból tevődik össze. Gergő ebben a városban hétfőn egy 6,5 km hosszú taxizás után 2825 forintot fizetett, kedden pedig egy 10,4 kilométeres út után 4190 forintot.\nHány forint ebben a városban az alapdíj, és hány forint a kilométerdíj?')), telj(SZUNET().show)] },
      { say: 'Legyen a az alapdíj, k a kilométerdíj. A viteldíj alapdíj plusz kilométerek szorozva k-val. Két út, két egyenlet.',
        show: sor('blue', '1', `a: alapdíj,  k: kilométerdíj (Ft)      ${R('a + 6,5k = 2825', 'a + 10,4k = 4190')}`) },
      { say: 'Figyeld meg: az a együtthatója mindkét egyenletben 1. Ez a kulcs a gyors megoldáshoz.', show: jegyzet('Az alapdíj mindkét egyenletben egyszer szerepel.') },
    ] },
    // 8
    { kicker: '4. feladat', title: '4. megoldás: kivonás', steps: [
      { say: 'Az a együtthatója mindkettőben 1, ezért egyszerűen kivonom az elsőt a másodikból. Az a kiesik: 3,9k egyenlő 1365.',
        show: [sor('blue', '1', `${R('a + 6,5k = 2825', 'a + 10,4k = 4190')}`), sor('purple', '2', '3,9k = 1365   ⟶   k = 350')] },
      { say: 'A kilométerdíj 350 forint. Az elsőből: a egyenlő 2825 mínusz 6,5-ször 350, az 550 forint. Ellenőrzés: 550 meg 3640 az 4190.',
        show: sor('green', '✓', 'a = 2825 − 2275 = 550      Ellenőrzés: 550 + 10,4 · 350 = 4190 ✓') },
      { say: 'Az alapdíj 550 forint, a kilométerdíj 350 forint. Ez 5 pont.', show: [valasz('alapdíj <b>550 Ft</b>,   kilométerdíj <b>350 Ft</b>'), pontok('egyenletrendszer 2 + 3,9k = 1365: 1 + k = 350: 1 + a = 550: 1')] },
      { say: 'Ez valójában egy lineáris függvény két pontból: a meredekség a kilométerdíj, a tengelymetszet az alapdíj.', show: jegyzet('Lineáris függvény két pontból: meredekség = kilométerdíj, tengelymetszet = alapdíj.') },
    ] },
    // 9
    { kicker: '5. feladat', title: 'Két pozitív szám', steps: [
      { say: 'Két pozitív szám összege 15. Ha a kisebb háromszorosához hozzáadjuk a nagyobb kétszeresét, ugyanannyit kapunk, mint ha a nagyobb háromszorosából kivonjuk a kisebb kétszeresét. Melyik ez a két szám? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(5, 2, '2026. május · II. rész, 13. b)', 6, 'Két pozitív szám összege 15. Ha a kisebb szám háromszorosához hozzáadjuk a nagyobb szám kétszeresét, akkor ugyanazt az értéket kapjuk, mintha a nagyobb szám háromszorosából kivonjuk a kisebb szám kétszeresét.\nHatározza meg ezt a két számot!')), telj(SZUNET().show)] },
      { say: 'Legyen x a kisebb, y a nagyobb szám. Az első feltétel: x plusz y egyenlő 15. A második mondatot lassan fordítsd le: 3x plusz 2y egyenlő 3y mínusz 2x.',
        show: sor('blue', '1', `x: kisebb,  y: nagyobb      ${R('x + y = 15', '3x + 2y = 3y − 2x')}`) },
      { say: 'Itt a második egyenlet nem rendezett alakú. Ne ijedj meg tőle, először rendezd!', show: jegyzet('Először rendezd: az ismeretlenek balra, a számok jobbra!') },
    ] },
    // 10
    { kicker: '5. feladat', title: '5. megoldás: rendezés, behelyettesítés', steps: [
      { say: 'A másodikat rendezve: 5x egyenlő y. Ezt beírom az elsőbe: 6x egyenlő 15, x egyenlő 2,5. Ebből y egyenlő 12,5.', show: [sor('blue', '1', `${R('x + y = 15', '3x + 2y = 3y − 2x')}`), sor('purple', '2', '5x = y   ⟶   x + 5x = 15   ⟶   x = 2,5,   y = 12,5')] },
      { say: 'Ellenőrzés a szövegben: 2,5 meg 12,5 az 15. 7,5 meg 25 az 32,5, és 37,5 mínusz 5 is 32,5.', show: sor('green', '✓', 'Ellenőrzés: 2,5 + 12,5 = 15 ✓   7,5 + 25 = 32,5 = 37,5 − 5 ✓') },
      { say: 'A két szám a 2,5 és a 12,5. Ez 6 pont.', show: [valasz('a két szám: <b>2,5</b> és <b>12,5</b>'), pontok('egyenletrendszer 2 + 5x = y: 1 + x 1 + y 1 + ellenőrzés 1')] },
      { say: 'Itt nem egész a megoldás, és ez rendben van: a feladat pozitív számokat kért, nem egészeket.', show: jegyzet('Nem egész? Csak akkor baj, ha a szöveg egészt kér (darabszám, létszám).') },
    ] },
    // 11
    { kicker: '6. feladat', title: 'Arányok változása', steps: [
      { say: 'Egy ceruzagyárban a nők és a férfiak aránya 3 a 2-höz. Ha felvennének még 5 nőt és 6 férfit, az arány 4 a 3-hoz lenne. Hány nő és hány férfi dolgozik jelenleg a gyárban? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(6, 2, '2022. október · II. rész, 17. b)', 6, 'Egy ceruzagyárban jelenleg az ott dolgozó nők és férfiak aránya 3 : 2. Ha felvennének még 5 nőt és 6 férfit, akkor ez az arány 4 : 3-ra módosulna.\nHány nő és hány férfi dolgozik jelenleg a gyárban?')), telj(SZUNET().show)] },
      { say: 'Legyen n a nők, f a férfiak száma. Az arány tört alakban: n per f egyenlő 3 per 2. A felvétel után: n plusz 5 per f plusz 6 egyenlő 4 per 3.',
        show: sor('blue', '1', `n: nők,  f: férfiak      ${R('n : f = 3 : 2', '(n + 5) : (f + 6) = 4 : 3')}`) },
      { say: 'Az arányt mindig írhatod törtként, és utána keresztbe szorozhatsz.', show: jegyzet('n : f = 3 : 2   ⟺   n/f = 3/2   ⟺   2n = 3f') },
    ] },
    // 12
    { kicker: '6. feladat', title: '6. megoldás: keresztbe szorzás', steps: [
      { say: 'Szorozz keresztbe! Az elsőből 2n egyenlő 3f, vagyis n egyenlő 1,5f. A másodikból 3n plusz 15 egyenlő 4f plusz 24.', show: [sor('blue', '1', `${R('n : f = 3 : 2', '(n + 5) : (f + 6) = 4 : 3')}`), sor('purple', '2', 'n = 1,5f      3(n + 5) = 4(f + 6)   ⟶   3n + 15 = 4f + 24')] },
      { say: 'Behelyettesítve: 4,5f plusz 15 egyenlő 4f plusz 24, 0,5f egyenlő 9, f egyenlő 18. Ebből n egyenlő 27.', show: sor('purple', '3', '4,5f + 15 = 4f + 24 ⟶ 0,5f = 9 ⟶ f = 18,   n = 27') },
      { say: 'Ellenőrzés: 27 a 18-hoz az 3 a 2-höz. És 32 a 24-hez az 4 a 3-hoz.', show: sor('green', '✓', 'Ellenőrzés: 27 : 18 = 3 : 2 ✓   32 : 24 = 4 : 3 ✓') },
      { say: 'Jelenleg 27 nő és 18 férfi dolgozik a gyárban. Ez 6 pont.', show: [valasz('<b>27 nő</b> és <b>18 férfi</b>'), pontok('jelölés 1 + egyenlet 1 + rendezés 1 + megoldás 1 + 27 és 18: 1 + ellenőrzés 1')] },
    ] },
    // 13
    { kicker: '7. feladat', title: 'Két telek, egy kerítés', steps: [
      { say: 'Egy faluban 12 egyforma, téglalap alakú telket osztanak ki. Két család két szomszédos telket vesz, és a kettőt együtt kerítik be. Ha a telkek a rövidebb oldalukkal csatlakoznak, 228 méter kerítés kell, ha a hosszabbal, 156 méter. Mekkora egy telek területe? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(7, 3, '2023. május · II. rész, 18. d)', 7, 'Két szomszédos, egybevágó, téglalap alakú telek köré úgy építenek kerítést, hogy a két telket nem választják el egymástól kerítéssel. Ha a két szomszédos telek a rövidebb oldalával csatlakozik egymáshoz, akkor 228 méter kerítésre, ha a hosszabb oldallal csatlakozik egymáshoz, akkor 156 méter kerítésre lesz szükségük összesen.\nMekkora egy telek területe?')), telj(SZUNET().show)] },
      { say: 'Rajzold le! Legyen a a rövidebb, b a hosszabb oldal. Ha a rövidebb oldalukkal csatlakoznak, egy hosszú téglalap lesz: két a és négy b a kerület.',
        show: [telj({ ...A.abra('t', TELEK, 'a két telek kétféle elrendezése'), w: 1000 })] },
      { say: 'Ha a hosszabb oldalukkal csatlakoznak, egy zömök téglalap: négy a és két b.', show: cs('t', { mutat: ['k2'] }) },
      { say: 'A két kerület a két egyenlet: 2a plusz 4b egyenlő 228, és 4a plusz 2b egyenlő 156.', show: sor('blue', '1', `a: rövidebb,  b: hosszabb oldal (m)      ${R('2a + 4b = 228', '4a + 2b = 156')}`) },
    ] },
    // 14
    { kicker: '7. feladat', title: '7. megoldás: a telek területe', steps: [
      { say: 'Az első egyenletet 2-vel osztva: a plusz 2b egyenlő 114, tehát a egyenlő 114 mínusz 2b.', show: sor('blue', '1', '2a + 4b = 228   ⟶   a = 114 − 2b') },
      { say: 'Beírva a másodikba: 456 mínusz 8b plusz 2b egyenlő 156, mínusz 6b egyenlő mínusz 300, b egyenlő 50. Ebből a egyenlő 14.',
        show: sor('purple', '2', '4(114 − 2b) + 2b = 156 ⟶ 456 − 6b = 156 ⟶ b = 50,   a = 14') },
      { say: 'Ellenőrzés: 28 meg 200 az 228, és 56 meg 100 az 156.', show: sor('green', '✓', 'Ellenőrzés: 2 · 14 + 4 · 50 = 228 ✓   4 · 14 + 2 · 50 = 156 ✓') },
      { say: 'De a kérdés a terület volt! 14-szer 50, az 700 négyzetméter.', show: valasz('egy telek területe: 14 · 50 = <b>700 m²</b>') },
      { say: 'Ez 7 pont, és az utolsó pont a területért jár. Aki a két oldalnál megáll, elveszíti.', show: pontok('egyenletrendszer 2 + a kifejezése 1 + behelyettesítés 1 + b 1 + a 1 + terület 1') },
      { say: 'A tipikus hiba: négy b helyett két b-t írnak, mert kimarad a belső kerítés gondolata. Rajzold le, és számold meg a kerítésdarabokat!', show: jegyzet('Rajzolj! A két telek közé nem kerül kerítés: a kerület 2a + 4b.') },
    ] },
    // 15
    { kicker: '8. feladat', title: 'Kedvezményes vonatjegyek', steps: [
      { say: 'Az utolsó, a legnehezebb. A Kiss család két teljes árú, egy 20 százalékos és egy 50 százalékos mérséklésű menetjegyet, és négy pótjegyet vett, 7960 forintért. A Nagy család öt 90 százalékos mérséklésű menetjegyet és öt pótjegyet vett, 1975 forintért. Mennyi a teljes árú jegy és a pótjegy? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(8, 3, '2023. október · II. rész, 17. d)', 8, 'A Kiss család két teljes árú, egy 20%-os mérséklésű és egy 50%-os mérséklésű menetjegyet, valamint négy gyorsvonati pótjegyet vett. Ezekért összesen 7960 Ft-ot fizettek. A Nagy család öt 90%-os mérséklésű menetjegyet és öt gyorsvonati pótjegyet vett. Ők ezekért összesen 1975 Ft-ot fizettek. (A pótjegyek ára egységes. A 20%-os, 50%-os, illetve 90%-os mérséklésű menetjegy ára a teljes árnál rendre 20, 50, illetve 90%-kal kevesebb.)\nMennyibe került egy teljes árú menetjegy, és mennyibe egy gyorsvonati pótjegy?')), telj(SZUNET().show)] },
      { say: 'Legyen x a teljes árú jegy, y a pótjegy ára. Az első csapda: a 20 százalékos mérséklés azt jelenti, hogy 20 százalékkal kevesebb. Az ára tehát 0,8x, nem 0,2x!',
        show: sor('blue', '1', 'x: teljes árú jegy,  y: pótjegy (Ft)      20% mérséklés: 0,8x   50%: 0,5x   90%: 0,1x') },
      { say: 'A Kiss család: 2x plusz 0,8x plusz 0,5x, ez 3,3x, plusz 4y egyenlő 7960. A Nagy család: 5-ször 0,1x, az 0,5x, plusz 5y egyenlő 1975.',
        show: sor('purple', '2', `${R('2x + 0,8x + 0,5x + 4y = 7960', '5 · 0,1x + 5y = 1975')}   ⟶   ${R('3,3x + 4y = 7960', '0,5x + 5y = 1975')}`) },
    ] },
    // 16
    { kicker: '8. feladat', title: '8. megoldás: a jegyárak', steps: [
      { say: 'A második egyenletet 5-tel osztva: 0,1x plusz y egyenlő 395, tehát y egyenlő 395 mínusz 0,1x.', show: sor('blue', '1', '0,5x + 5y = 1975   ⟶   y = 395 − 0,1x') },
      { say: 'Beírva az elsőbe: 3,3x plusz 1580 mínusz 0,4x egyenlő 7960. 2,9x egyenlő 6380, x egyenlő 2200. Ebből y egyenlő 175.',
        show: sor('purple', '2', '3,3x + 4(395 − 0,1x) = 7960 ⟶ 2,9x = 6380 ⟶ x = 2200,   y = 175') },
      { say: 'Ellenőrzés a szövegben: a mérsékelt jegyek 1760 és 1100 forint. A Kiss család: 4400 meg 1760 meg 1100 meg 700, az 7960. A Nagy család: 5-ször 220 meg 5-ször 175, az 1975.',
        show: sor('green', '✓', 'Ellenőrzés: 4400 + 1760 + 1100 + 700 = 7960 ✓   1100 + 875 = 1975 ✓') },
      { say: 'A teljes árú jegy 2200, a pótjegy 175 forint.', show: valasz('teljes árú jegy <b>2200 Ft</b>,   pótjegy <b>175 Ft</b>') },
      { say: 'Ez 8 pont: a mérsékelt árak felírása, a két egyenlet, a megoldás lépései és az ellenőrzés is pontot ér.', show: telj(pontok('mérsékelt árak 1 + két egyenlet 1 + 1 + kifejezés 1 + behelyettesítés 1 + x 1 + y 1 + ellenőrzés 1')) },
      { say: 'Ha a 90 százalékos mérséklést 0,9x-nek írod, minden elcsúszik. Mindig kérdezd meg magadtól: mennyit fizetek valójában?', show: jegyzet('90%-os mérséklés: a jegy <b>10%-át</b> fizeted ⟶ 0,1x, nem 0,9x!') },
    ] },
    // 17
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Szöveges feladatnál az első sor mindig a jelölés: mit jelöl x és y, milyen mértékegységben.', show: sor('blue', '1', 'jelölés: „x: 1 dl almalé ára (Ft)” – ez is pontot ér') },
      { say: 'Ha két egyenlet szimmetrikus, mint a 3a plusz 5b és az 5a plusz 3b, add össze és vond ki őket.', show: sor('purple', '2', 'szimmetrikus együtthatók ⟶ összeg és különbség') },
      { say: 'Ha ugyanaz az együttható áll egy ismeretlen előtt, egyszerűen vond ki a két egyenletet, mint a taxinál.', show: sor('indigo', '3', 'azonos együttható ⟶ kivonás, az ismeretlen kiesik') },
      { say: 'És a végén mindig arra válaszolj, amit kérdeztek: a területre, a darabszámra, az árra. Az ellenőrzést pedig a szövegben végezd!', show: sor('green', '4', 'válasz a <b>kérdésre</b>, ellenőrzés a <b>szövegben</b>') },
    ] },
    // 18
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc érettségi feladat, 50 pont! Jöjjön a házi kihívás, ez is érettségi feladat. 4 kiló kristálycukor és 1 kiló barna cukor 2600 forint, 3 kiló kristálycukor és 2 kiló barna cukor 3275 forint. Mennyibe kerül egy kiló az egyikből és a másikból?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2024. október · II. rész, 16. a)', pont: 6, html: 'Emese süteményeket süt, amihez 5 kg cukrot vásárol. Ha 4 kg kristálycukrot és 1 kg barna cukrot vásárolna, akkor 2600 Ft-ot, ha 3 kg kristálycukrot és 2 kg barna cukrot vásárolna, akkor 3275 Ft-ot fizetne.\nMennyibe kerül 1 kg kristálycukor, és mennyibe kerül 1 kg barna cukor?' } },
      { say: 'Segítség: az első egyenletben a barna cukor együtthatója 1, ezért a behelyettesítés a gyors út. Az eredmény: 385 és 1060 forint.', show: jegyzet('Tipp: y = 2600 − 4x.   Eredmény: kristálycukor 385 Ft/kg, barna cukor 1060 Ft/kg.') },
      { say: 'Ezzel az egyenletrendszerek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az egyenletrendszerek! 💪') },
    ] },
  ],
};
