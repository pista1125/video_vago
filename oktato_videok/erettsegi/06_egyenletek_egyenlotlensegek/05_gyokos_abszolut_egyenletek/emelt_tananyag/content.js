// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.5 Négyzetgyökös és abszolútértékes egyenletek · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/05-gyokos-abszolut-egyenletek (theory.tsx, examples.tsx – EMELT részek)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2021. máj. 1. a), 2023. máj. 8. a), 2024. okt. 3. a), 2026. máj. 5. b))
// a párjában vannak: ../emelt_feladatmegoldas. A 3.3 E (|x − 4| = |x + 2|, |x + 1| + |x − 3| = 4, |2x − 6| = x + 3, grafikon)
// és a középszintű ../tananyag példáit nem ismétli. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, fej, tabla, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { koord } = require('../abrak65');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HAMIS = (html) => sor('red', '✗', 'Ellenőrzés: ' + html);
const KIK = (html, ic) => sor('blue', ic || '≥', '<b>Kikötés:</b>  ' + html);
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 300, axisY: 210, padL: 60, koz: 80, big, ...o });
const O5 = '1.25fr 1.5fr 1.15fr 1.1fr';

// ---- |x + 1| = 3x − 5 grafikusan: a V alakú y = |x + 1| és az y = 3x − 5 egyenes ----
//   kulcsok: v (y = |x + 1|), e (y = 3x − 5), h (az y = −x − 1 félegyenes folytatása, szaggatott), P (3; 4), Q (1; −2)
const VGRAF = koord({ from: -3, to: 5, lo: -4, hi: 6, w: 580, h: 700, xjel: [-1, 1, 3], yjel: [4, -2],
  gorbek: [
    { k: 'v', f: (x) => Math.abs(x + 1), nev: 'y = |x + 1|', nx: -1.6, ny: 3.4 },
    { k: 'e', f: (x) => 3 * x - 5, szin: A.TON.blue, nev: 'y = 3x − 5', nx: 1.9, ny: 5.3 },
    { k: 'h', f: (x) => -x - 1, a: -1, b: 2.5, szin: A.TON.red, szagg: true, nev: 'y = −(x + 1)', nx: 3.4, ny: -3.4 },
  ],
  pontok: [
    { k: 'P', x: 3, y: 4, szin: A.TON.green, nev: '(3; 4)', dx: -64, dy: -20 },
    { k: 'Q', x: 1, y: -2, szin: A.TON.red, nev: '(1; −2)', dx: 72, dy: 8 },
  ] });

module.exports = {
  id: 'erettsegi_6_5_emelt_gyokos_abszolut_egyenletek',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Négyzetgyökös és abszolútértékes egyenletek – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű folytatás: két gyök egy egyenletben, új ismeretlen, és abszolútérték esetszétválasztással.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Gyök alatt 3x plusz 1, mínusz gyök alatt x plusz 4 egyenlő 1. Kétszer kell négyzetre emelni, és két jelölt jön ki. Melyik a jó?',
      show: [{ t: 'iras', text: '√(3x + 1) − √(x + 4) = 1', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Az egyik jelölt nagyon gyanús: első ránézésre jónak tűnik, mégis hamis gyök. A videóban kiderül, melyik.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: két gyökös tag, új ismeretlen, esetszétválasztás, több abszolútérték, és egy abszolútértékes egyenlőtlenség.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Két gyökös tag', szo: 'két gyökös' },
        { html: 'Új ismeretlen', szo: 'új ismeretlen' },
        { html: 'Esetszétválasztás', szo: 'esetszétválasztás' },
        { html: 'Egyenlőtlenség', szo: 'egyenlőtlenség' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.5', title: 'Négyzetgyökös és abszolútértékes egyenletek – emelt szint', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten ez a téma általában egy nagyobb feladat része: egy függvény, egy sorozat vagy egy trigonometrikus egyenlet belsejében bukkan elő.', show: kiemelt('purple', 'Beépül a nagy feladatokba', 'I. részben 5–8 pont, II. részben egy 16 pontos feladat egyik lépése.') },
      { say: 'Gyökös egyenletnél a pontozás szigorú: az értelmezési tartomány, a négyzetre emelés és az ellenőrzés is külön pontot ér.', show: sor('blue', '1', 'gyökös: értelmezési tartomány + értékkészlet + ellenőrzés – mind pont') },
      { say: 'A 2024-es vizsgaleírás szerint az esetszétválasztásos abszolútértékes egyenlet csak emelt szinten szerepel.', show: sor('green', '2', 'abszolútérték: |ax + b| = cx + d, két abszolútérték – csak emelten') },
      { say: 'Az alapokat, a négy lépést és a hamis gyököt a középszintű videóban már láttad. Az érettségi feladatok a feladatmegoldó videóban jönnek.', show: jegyzet('Alapok: a középszintű 6.5 videó. Érettségi feladatok: az emelt feladatmegoldó videóban.') },
    ] },
    // 3
    { kicker: 'Ismétlés', title: 'Ekvivalens átalakítás egy intervallumon', steps: [
      { say: 'Az emelt útmutatók egy elegáns megoldást is elfogadnak. Nézzük: gyök alatt 10 mínusz x egyenlő x mínusz 4.', show: sor('indigo', '?', '√(10 − x) = x − 4') },
      { say: 'A gyök értelmezési tartománya miatt x legfeljebb 10. A gyök értékkészlete miatt a jobb oldal nem negatív: x legalább 4.', show: KIK('10 − x ≥ 0 ⟶ x ≤ 10;      x − 4 ≥ 0 ⟶ x ≥ 4      ⟶   x ∈ [4; 10]') },
      { say: 'Ezen az intervallumon mindkét oldal nemnegatív, ezért itt a négyzetre emelés ekvivalens átalakítás.', show: sor('purple', '💡', 'a [4; 10] intervallumon mindkét oldal ≥ 0   ⟶   a négyzetre emelés <b>ekvivalens</b>') },
      { say: 'Négyzetre emelve: 10 mínusz x egyenlő x négyzet mínusz 8x plusz 16. Rendezve: x négyzet mínusz 7x plusz 6 egyenlő nulla. A gyökök: 1 és 6.', show: sor('blue', '1', `10 − x = ${N('x')} − 8x + 16   ⟶   ${N('x')} − 7x + 6 = 0   ⟶   1;  6`) },
      { say: 'Az 1 nincs benne az intervallumban, a 6 benne van. Behelyettesítés nélkül is tudjuk: a 6 megoldás, az 1 nem.', show: [valasz('x = <b>6</b>      (1 ∉ [4; 10])'), ELL('x = 6 → √4 = 2,   6 − 4 = 2 ✓')] },
      { say: 'Az útmutató szerint a behelyettesítés és az ekvivalenciára hivatkozás is ér pontot. Ha bizonytalan vagy, helyettesíts be!', show: jegyzet('„Ellenőrzés behelyettesítéssel <b>vagy</b> ekvivalens átalakításokra hivatkozással.”') },
    ] },
    // 4
    { kicker: 'Két gyökös tag', title: 'Két gyök: először válaszd szét őket!', steps: [
      { say: 'És itt a videó eleji fejtörő! Gyök alatt 3x plusz 1, mínusz gyök alatt x plusz 4 egyenlő 1.', show: sor('indigo', '❓', '√(3x + 1) − √(x + 4) = 1') },
      { say: 'Értelmezési tartomány: mindkét gyök alatt nemnegatív szám kell. A kettő közös része: x legalább mínusz egyharmad.', show: KIK('3x + 1 ≥ 0   és   x + 4 ≥ 0   ⟶   x ≥ −1/3') },
      { say: 'Ne emeld négyzetre így! A két gyököt válaszd szét a két oldalra: gyök alatt 3x plusz 1 egyenlő 1 plusz gyök alatt x plusz 4. Így mindkét oldal biztosan pozitív.', show: sor('blue', '1', '√(3x + 1) = 1 + √(x + 4)') },
      { say: 'Első négyzetre emelés. A jobb oldalon egy kéttag négyzete áll: 1, plusz a kétszeres szorzat, plusz x plusz 4.', show: sor('blue', '2', '3x + 1 = 1 + 2√(x + 4) + x + 4') },
      { say: 'Az egyik gyök eltűnt, a másik a kétszeres szorzatban maradt. Izoláljuk: 2x mínusz 4 egyenlő 2-szer gyök alatt x plusz 4. Osztva 2-vel: x mínusz 2 egyenlő gyök alatt x plusz 4.', show: sor('purple', '3', '2x − 4 = 2√(x + 4)   ⟶   x − 2 = √(x + 4)') },
    ] },
    // 5
    { kicker: 'Két gyökös tag', title: 'A második négyzetre emelés', steps: [
      { say: 'Most egyetlen gyök maradt, jöhet a szokásos lépés. Új kikötés: a bal oldal, x mínusz 2 sem lehet negatív. x legalább 2.', show: KIK('x − 2 ≥ 0   ⟶   x ≥ 2') },
      { say: 'Második négyzetre emelés: x négyzet mínusz 4x plusz 4 egyenlő x plusz 4.', show: sor('blue', '4', `${N('x')} − 4x + 4 = x + 4`) },
      { say: 'Rendezve: x négyzet mínusz 5x egyenlő nulla. Kiemelve x-et: x egyenlő 0, vagy x egyenlő 5.', show: sor('blue', '5', `${N('x')} − 5x = 0   ⟶   x(x − 5) = 0   ⟶   x₁ = 0,   x₂ = 5`) },
      { say: 'A 0 gyanús: benne van az értelmezési tartományban, de az x legalább 2 kikötést megsérti. Behelyettesítve: gyök alatt 1, mínusz gyök alatt 4, az 1 mínusz 2, vagyis mínusz 1. Nem 1! Hamis gyök.', show: HAMIS('x = 0 → √1 − √4 = −1, jobb oldal: 1 ✗   hamis gyök') },
      { say: 'Az 5: gyök alatt 16 mínusz gyök alatt 9, az 4 mínusz 3, vagyis 1. Ez a megoldás, és ez a fejtörő válasza.', show: ELL('x = 5 → √16 − √9 = 4 − 3 = 1 ✓') },
      { say: 'Figyeld meg: a hamis gyök a második négyzetre emelésnél csúszott be. Két négyzetre emelés után mindig ellenőrizz!', show: valasz('x = <b>5</b>   (a 0 hamis gyök)') },
    ] },
    // 6
    { kicker: 'Új ismeretlen', title: 'Új ismeretlen gyökös egyenletben', steps: [
      { say: 'Néha a négyzetre emelés negyedfokú egyenletre vezetne. Nézd ezt: x négyzet plusz x, plusz gyök alatt x négyzet plusz x plusz 3 egyenlő 9.', show: sor('indigo', '?', `${N('x')} + x + √(${N('x')} + x + 3) = 9`) },
      { say: 'Észrevetted? Az x négyzet plusz x a gyökön kívül és belül is ott van. Legyen t a gyök: t egyenlő gyök alatt x négyzet plusz x plusz 3. És rögtön írd fel: t nem negatív!', show: telj(kiemelt('purple', 'Új ismeretlen', `t = √(${N('x')} + x + 3) ≥ 0      ⟶      ${N('x')} + x = ${N('t')} − 3`)) },
      { say: 'Behelyettesítve: t négyzet mínusz 3 plusz t egyenlő 9. Rendezve: t négyzet plusz t mínusz 12 egyenlő nulla. A gyökök: 3 és mínusz 4.', show: sor('blue', '1', `${N('t')} + t − 12 = 0   ⟶   t₁ = 3,   t₂ = −4`) },
      { say: 'A mínusz 4-et azonnal elvetjük, mert t egy gyök értéke, nem lehet negatív.', show: sor('red', '✗', 't = −4 &lt; 0   ⟶   elvetjük') },
      { say: 'Marad: gyök alatt x négyzet plusz x plusz 3 egyenlő 3. Négyzetre emelve: x négyzet plusz x mínusz 6 egyenlő nulla. A gyökök: 2 és mínusz 3.', show: sor('blue', '2', `${N('x')} + x + 3 = 9   ⟶   ${N('x')} + x − 6 = 0   ⟶   x₁ = 2,   x₂ = −3`) },
      { say: 'Ellenőrzés: mindkettőnél x négyzet plusz x egyenlő 6, a gyök alatt 9, az 3. 6 plusz 3 az 9. Mindkettő megoldás!', show: [ELL('x = 2 és x = −3 → 6 + √9 = 9 ✓'), valasz('x₁ = <b>2</b>,   x₂ = <b>−3</b>')] },
    ] },
    // 7
    { kicker: 'Abszolútérték', title: 'Esetszétválasztás: |x + 1| = 3x − 5', steps: [
      { say: 'Váltsunk az abszolútértékre! Ha az abszolútértéken kívül is van x, esetekre bontunk. Nézzük: abszolútérték x plusz 1 egyenlő 3x mínusz 5.', show: sor('indigo', '?', '|x + 1| = 3x − 5') },
      { say: 'Hol vált előjelet a belseje? Ahol x plusz 1 nulla, vagyis mínusz 1-nél. Ez két tartományra osztja a számegyenest.', show: sor('blue', '0', 'x + 1 = 0   ⟶   x = −1   (töréspont)') },
      { say: 'Első eset: x legalább mínusz 1. Itt a belseje nemnegatív, az abszolútérték elhagyható. x plusz 1 egyenlő 3x mínusz 5, ebből x egyenlő 3. A 3 legalább mínusz 1, tehát elfogadjuk.', show: sor('green', 'I.', 'x ≥ −1:   x + 1 = 3x − 5   ⟶   x = 3   ∈ tartomány ✓') },
      { say: 'Második eset: x kisebb, mint mínusz 1. Itt a belseje negatív, az abszolútérték a mínusz egyszerese: mínusz x mínusz 1 egyenlő 3x mínusz 5. Ebből 4x egyenlő 4, x egyenlő 1. De az 1 nem kisebb, mint mínusz 1! Elvetjük.',
        show: sor('red', 'II.', 'x &lt; −1:   −(x + 1) = 3x − 5   ⟶   x = 1   ∉ tartomány ✗') },
      { say: 'Ellenőrzés: x egyenlő 3-nál a bal oldal 4, a jobb oldal 9 mínusz 5, az is 4.', show: ELL('x = 3 → |4| = 4,   3 · 3 − 5 = 4 ✓') },
      { say: 'Az egyetlen megoldás a 3. Tipikus hiba: a második esetből kapott 1-et is elfogadni, pedig az nem a saját tartományából jött.', show: valasz('x = <b>3</b>   (az x = 1 nem a saját tartományából jött)') },
    ] },
    // 8
    { kicker: 'Abszolútérték', title: 'Gyorsabb út és a grafikus kép', steps: [
      { say: 'Van egy gyorsabb út is. A bal oldal abszolútérték, tehát nem negatív. Akkor a jobb oldal sem lehet az: 3x mínusz 5 legalább nulla, x legalább öt harmad.',
        show: [{ ...A.abra('v', VGRAF, 'koordináta-rendszer: y = |x + 1| és y = 3x − 5 grafikonja'), bal: true, w: 580 }, KIK('3x − 5 ≥ 0   ⟶   x ≥ 5/3')] },
      { say: 'Ezzel a feltétellel elég a két esetet felírni: a belseje egyenlő a jobb oldallal, vagy annak ellentettjével. Ez 3-at és 1-et ad.', show: sor('blue', '1', 'x + 1 = 3x − 5 ⟶ x = 3;      x + 1 = −(3x − 5) ⟶ x = 1') },
      { say: 'Az 1 kisebb, mint öt harmad, ezért kiesik. A 3 marad.', show: sor('green', '2', '1 &lt; 5/3 ⟶ kiesik;      3 ≥ 5/3 ⟶ x = 3') },
      { say: 'Most nézd a grafikonon! A lila V alak az abszolútérték, a kék egyenes a jobb oldal. Egyetlen metszéspontjuk van: a 3; 4 pont.', show: [cs('v', { mutat: ['v', 'e', 'P'] }), sor('green', '3', 'egy metszéspont:   (3; 4)')] },
      { say: 'Az 1 honnan jött? A V bal szárának egyenesét, a mínusz x mínusz 1-et meghosszabbítva az egyenes az 1; mínusz 2 pontban metszi. Ez a pont nincs rajta a V-n.', show: [cs('v', { mutat: ['h', 'Q'] }), sor('red', '4', 'a bal szár meghosszabbítása:   (1; −2)   – nincs a V-n')] },
    ] },
    // 9
    { kicker: 'Két abszolútérték', title: 'Két abszolútérték egyenlősége: |A| = |B|', steps: [
      { say: 'Ha két abszolútérték egyenlő, nem kell tartományokra bontani. Két szám abszolútértéke akkor egyenlő, ha a két szám egyenlő, vagy egymás ellentettje.', show: kiemelt('purple', '|A| = |B|', 'A = B   <b>vagy</b>   A = −B') },
      { say: 'Példa: abszolútérték 2x mínusz 3 egyenlő abszolútérték x plusz 6. A 3.3-as emelt videóban egy egyszerűbbet már távolsággal oldottunk meg. Itt az x együtthatója nem egyezik, ezért algebrával megyünk.', show: sor('indigo', '?', '|2x − 3| = |x + 6|') },
      { say: 'Első eset: 2x mínusz 3 egyenlő x plusz 6, ebből x egyenlő 9.', show: sor('blue', '1', '2x − 3 = x + 6   ⟶   x = 9') },
      { say: 'Második eset: 2x mínusz 3 egyenlő mínusz x mínusz 6. 3x egyenlő mínusz 3, x egyenlő mínusz 1.', show: sor('blue', '2', '2x − 3 = −(x + 6)   ⟶   3x = −3   ⟶   x = −1') },
      { say: 'Ellenőrzés: x egyenlő 9-nél mindkét oldal 15. Mínusz 1-nél a bal oldal mínusz 5 abszolútértéke, a jobb 5. Mindkettő jó.', show: [ELL('x = 9 → |15| = |15| ✓,      x = −1 → |−5| = |5| ✓'), valasz('x₁ = <b>9</b>,   x₂ = <b>−1</b>')] },
      { say: 'Másik út: mindkét oldalt négyzetre emeled. Mivel mindkét oldal nemnegatív, ez itt ekvivalens átalakítás.', show: jegyzet('|A| = |B|  ⟺  A² = B²   (mindkét oldal ≥ 0, ezért ekvivalens)') },
    ] },
    // 10
    { kicker: 'Több abszolútérték', title: 'Intervallumokra bontás: |2x − 4| − |x + 1| = 2', steps: [
      { say: 'Ha két abszolútérték különbsége vagy összege szerepel, a töréspontok szerint bontunk. Itt a 2x mínusz 4 a 2-nél, az x plusz 1 a mínusz 1-nél vált előjelet.', show: sor('indigo', '?', '|2x − 4| − |x + 1| = 2;      töréspontok:  x = −1,   x = 2') },
      { say: 'Három tartomány lesz. Írjuk táblázatba: melyik abszolútérték hogyan bomlik fel, és mi jön ki.', show: fej(['tartomány', 'felbontva', 'megoldás', 'elfogadjuk?'], O5) },
      { say: 'Mínusz 1 előtt mindkét belső negatív: 4 mínusz 2x, plusz x plusz 1, egyenlő 2. Ebből x egyenlő 3. De a 3 nem kisebb, mint mínusz 1: nem fogadjuk el.', show: tabla(['x &lt; −1', '−(2x − 4) + (x + 1) = 2', 'x = 3', '✗  3 ∉'], O5) },
      { say: 'Mínusz 1 és 2 között az első belső negatív, a második nem: 4 mínusz 2x, mínusz x mínusz 1 egyenlő 2. Ebből x egyenlő egyharmad. Ez benne van: elfogadjuk.', show: tabla(['−1 ≤ x &lt; 2', '−(2x − 4) − (x + 1) = 2', 'x = 1/3', '✓'], O5) },
      { say: '2-től kezdve mindkét belső nemnegatív: 2x mínusz 4 mínusz x mínusz 1 egyenlő 2, ebből x egyenlő 7. Ez is benne van.', show: tabla(['x ≥ 2', '(2x − 4) − (x + 1) = 2', 'x = 7', '✓'], O5) },
      { say: 'Ellenőrzés: egyharmadnál 10 harmad mínusz 4 harmad, az 2. 7-nél 10 mínusz 8, az is 2. A megoldások: egyharmad és 7.', show: [ELL('x = 1/3 → 10/3 − 4/3 = 2 ✓,      x = 7 → 10 − 8 = 2 ✓'), valasz('x₁ = <b>1/3</b>,   x₂ = <b>7</b>')] },
    ] },
    // 11
    { kicker: 'Egyenlőtlenség', title: 'Abszolútértékes egyenlőtlenség', steps: [
      { say: 'Ugyanez működik egyenlőtlenségre is. Oldjuk meg: abszolútérték x mínusz 2 kisebb, mint 2x plusz 1.', show: [VONAL('n', -1, 4, [2], { labels: [-1, 0, 1, 2, 3, 4] }), sor('indigo', '?', '|x − 2| &lt; 2x + 1')] },
      { say: 'Első eset: x legalább 2. Az abszolútérték elhagyható: x mínusz 2 kisebb, mint 2x plusz 1, vagyis x nagyobb, mint mínusz 3. Ez a tartomány minden pontjára igaz.',
        show: [sor('green', 'I.', 'x ≥ 2:   x − 2 &lt; 2x + 1   ⟶   x &gt; −3   ⟶   minden x ≥ 2 jó'), { t: 'do', id: 'n', szakasz: [{ a: 2, b: null, za: true, tone: 'green', szint: 1 }] }] },
      { say: 'Második eset: x kisebb, mint 2. Ekkor 2 mínusz x kisebb, mint 2x plusz 1, vagyis 3x nagyobb, mint 1, x nagyobb, mint egyharmad. A tartománnyal együtt: egyharmad és 2 között.',
        show: [sor('blue', 'II.', 'x &lt; 2:   2 − x &lt; 2x + 1   ⟶   x &gt; 1/3   ⟶   1/3 &lt; x &lt; 2'), { t: 'do', id: 'n', szakasz: [{ a: 1 / 3, b: 2, za: false, zb: false, tone: 'blue', szint: 2 }] }] },
      { say: 'A két rész uniója: x nagyobb, mint egyharmad.', show: [{ t: 'do', id: 'n', szakasz: [{ a: 1 / 3, b: null, za: false, tone: 'purple', szint: 0 }] }, valasz('x &gt; <b>1/3</b>,   azaz   M = ]1/3; ∞[')] },
      { say: 'Próba: x egyenlő 0-nál a bal oldal 2, a jobb oldal 1. A 2 nem kisebb, mint 1, tehát a 0 valóban nem megoldás. x egyenlő 1-nél 1 kisebb, mint 3: jó.', show: ELL('x = 0 → 2 &lt; 1 nem igaz (nem megoldás);   x = 1 → 1 &lt; 3 ✓') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két egyenlet: x mínusz 3-szor gyök x, mínusz 4 egyenlő nulla; és abszolútérték x mínusz 5 egyenlő 2x plusz 1. Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Oldd meg a valós számok halmazán!\na)  x − 3√x − 4 = 0          b)  |x − 5| = 2x + 1' }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben legyen t egyenlő gyök x, ami nem negatív. t négyzet mínusz 3t mínusz 4 egyenlő nulla, a gyökök 4 és mínusz 1. A mínusz 1 kiesik.', show: sor('blue', 'a', `t = √x ≥ 0:   ${N('t')} − 3t − 4 = 0   ⟶   t = 4   (t = −1 ✗)`) },
      { say: 'Gyök x egyenlő 4, tehát x egyenlő 16. Ellenőrzés: 16 mínusz 12 mínusz 4, az nulla.', show: sor('blue', '✓', 'x = 16:   16 − 3 · 4 − 4 = 0 ✓') },
      { say: 'A b) részben a jobb oldal nem lehet negatív: x legalább mínusz egyketted. Az első eset x egyenlő mínusz 6-ot ad, ez kiesik. A második: x mínusz 5 egyenlő mínusz 2x mínusz 1, 3x egyenlő 4, x egyenlő négyharmad.',
        show: sor('purple', 'b', 'x ≥ −1/2:   x − 5 = 2x + 1 ⟶ x = −6 ✗;      x − 5 = −(2x + 1) ⟶ x = 4/3') },
      { say: 'Ellenőrzés: négyharmad mínusz 5 az mínusz tizenegy harmad, abszolútértéke tizenegy harmad. A jobb oldal nyolc harmad plusz 1, az is tizenegy harmad.', show: sor('purple', '✓', 'x = 4/3:   |4/3 − 5| = 11/3,   2 · 4/3 + 1 = 11/3 ✓') },
    ] },
    // 13
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: két gyököt egy oldalon hagyni négyzetre emeléskor. A kétszeres szorzatban a két gyök szorzata marad, ez sokkal nehezebb.', show: sor('red', '1', 'két gyök egy oldalon   ⟶   előbb válaszd szét őket!') },
      { say: 'A második: a második négyzetre emelés előtt elfelejteni az új kikötést, és utána az ellenőrzést.', show: sor('red', '2', 'második négyzetre emelés   ⟶   új kikötés + ellenőrzés') },
      { say: 'A harmadik: új ismeretlennél nem kizárni a negatív t-t.', show: sor('red', '3', 't = √(…) ≥ 0   ⟶   a negatív t azonnal kiesik') },
      { say: 'A negyedik: esetszétválasztásnál elfogadni olyan gyököt, amely nem a saját tartományából jött.', show: sor('red', '4', 'esetszétválasztás: csak a saját tartományába eső gyök jó') },
      { say: 'Az ötödik: a középső tartományban kapott azonosságot vagy ellentmondást rosszul értelmezni. Azonosságnál az egész tartomány megoldás, ellentmondásnál ott nincs megoldás.', show: sor('red', '5', 'azonosság ⟶ az egész tartomány;      ellentmondás ⟶ ott nincs megoldás') },
    ] },
    // 14
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Két gyöknél válaszd szét őket, emelj négyzetre kétszer, és ellenőrizz.', show: sor('blue', '1', '√A = c + √B   ⟶   kétszeri négyzetre emelés   ⟶   ellenőrzés') },
      { say: 'Ha ugyanaz a kifejezés a gyökön kívül és belül is ott van, vezess be új ismeretlent, és írd fel, hogy t nem negatív.', show: sor('purple', '2', 't = √(f(x)) ≥ 0') },
      { say: 'Abszolútértéknél a töréspontok szerint bontasz esetekre, vagy a jobb oldal nemnegativitását használod.', show: sor('green', '3', 'töréspontok ⟶ tartományok ⟶ csak a saját tartományba eső gyök') },
      { say: 'Két abszolútérték egyenlőségénél: A egyenlő B, vagy A egyenlő mínusz B.', show: sor('amber', '4', '|A| = |B|   ⟺   A = B  vagy  A = −B') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Kikötés, esetek, ellenőrzés! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
