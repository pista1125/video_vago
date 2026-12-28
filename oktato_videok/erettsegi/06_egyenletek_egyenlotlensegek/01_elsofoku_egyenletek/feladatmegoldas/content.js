// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok · FELADATMEGOLDÁS (középszint)
// Kilenc hivatalos (OH) érettségi feladat (35 pont), a pontozás a javítási-értékelési útmutatókból; a házi kihívás saját gyakorló feladat.
// A tananyagvideó példáit nem ismétli. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, lev, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
// széles bal oldalú levezetés (minden sorban ugyanakkora bal hasáb, így az egyenlőségjelek egymás alatt maradnak)
const SZ = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:640px;white-space:nowrap">${b}</span>`, j, muv, o);
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_6_1_elsofoku_egyenletek_feladatmegoldas',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Elsőfokú egyenletek – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megtanultad az elsőfokú egyenleteket. Most kilenc igazi érettségi feladat jön, összesen 35 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy tégla 1 kilogramm, meg egy fél tégla. Hány kilogramm egy tégla? Aki gyorsan rávágja, hogy másfél, az téved. A hatodik feladat után megkapod a választ.',
      show: [{ t: 'iras', text: '🧱 = 1 kg + ½ 🧱', at: 0.2 }, { t: 'jel', text: '?', at: 0.75 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz zárójeles és törtes egyenlet, taxi, golyók, gondolt szám, átlag, közös munka, és a végén egy bérlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Zárójeles és törtes egyenletek', szo: 'zárójeles' }, { html: 'Rövid szöveges feladatok', szo: 'taxi' },
        { html: 'Átlag, közös munka', szo: 'átlag' }, { html: 'Bérlet vagy jegy?', szo: 'bérlet' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.1', title: 'Elsőfokú egyenletek – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Zárójeles egyenlet', steps: [
      KARTYA('Az első feladat 2024 májusából való. Oldd meg a valós számok halmazán: 18-szor 7x plusz 96, plusz 19-szer 5x mínusz 56, egyenlő 1990!', 1, 1, '2024. május · II. rész, 13. a)', 4,
        'Oldja meg a valós számok halmazán az alábbi egyenletet!\n18 · (7x + 96) + 19 · (5x − 56) = 1990'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Nézzük! A számok nagyok, de ne ijedj meg, ez egy sima zárójeles egyenlet. Az első lépés a zárójelek felbontása.', show: SZ('18(7x + 96) + 19(5x − 56)', '1990', 'zárójelbontás') },
      { say: '18-szor 7x az 126x, 18-szor 96 az 1728. 19-szer 5x az 95x, 19-szer mínusz 56 az mínusz 1064. Most összevonok.', show: SZ('126x + 1728 + 95x − 1064', '1990', 'összevonás') },
      { say: '221x plusz 664 egyenlő 1990. Mindkét oldalból kivonok 664-et.', show: SZ('221x + 664', '1990', '− 664') },
      { say: '221x egyenlő 1326. Elosztom 221-gyel: x egyenlő 6.', show: [SZ('221x', '1326', ': 221'), SZ('x', '6')] },
      { say: 'Ellenőrzés: 7-szer 6 plusz 96 az 138, ennek 18-szorosa 2484. 5-ször 6 mínusz 56 az mínusz 26, ennek 19-szerese mínusz 494. A kettő összege 1990.', show: ELL('x = 6 → 18 · 138 + 19 · (−26) = 2484 − 494 = 1990') },
      { say: 'A megoldás x egyenlő 6. A 4 pont: a zárójelek felbontása, a rendezés, a megoldás és az ellenőrzés, mindegyik 1 pont.', show: [valasz('x = <b>6</b>'), pontok('zárójelek 1 + rendezés 1 + x = 6: 1 + ellenőrzés 1')] },
      { say: 'Tipikus hiba: 19-szer mínusz 56-nál plusz előjel marad. A zárójel előtti szorzó minden tagra vonatkozik, az előjelével együtt!', show: jegyzet('19 · (−56) = −1064, nem +1064!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Mínusz a törtvonal előtt', steps: [
      KARTYA('A második 2026 októberéből: 3x plusz 4 per 5, mínusz x plusz 5 per 6, egyenlő 3.', 2, 1, '2026. október · II. rész, 13. a)', 5,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${T('3x + 4', '5')} − ${T('x + 5', '6')} = 3`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'A nevezők 5 és 6, a közös nevező 30. Mindkét oldalt megszorzom 30-cal, a jobb oldali 3-at is: abból 90 lesz.', show: lev(`${T('3x + 4', '5')} − ${T('x + 5', '6')}`, '3', '· 30') },
      { say: 'Az első törtből 6-szor 3x plusz 4, a másodikból 5-ször x plusz 5. A törtvonal zárójel, ezért kiírom!', show: lev('6(3x + 4) − 5(x + 5)', '90', 'zárójelbontás') },
      { say: 'Felbontom: 18x plusz 24, mínusz 5x, mínusz 25. Itt a csapda: a mínusz a 25-re is vonatkozik! Aztán összevonok.', show: lev('18x + 24 − 5x − 25', '90', 'összevonás') },
      { say: '13x mínusz 1 egyenlő 90. Mindkét oldalhoz hozzáadok 1-et.', show: lev('13x − 1', '90', '+ 1') },
      { say: '13x egyenlő 91. Osztok 13-mal: x egyenlő 7.', show: [lev('13x', '91', ': 13'), lev('x', '7')] },
      { say: 'Ellenőrzés: 25 per 5 az 5, 12 per 6 az 2. 5 mínusz 2 az 3.', show: ELL(`x = 7 → ${T('25', '5')} − ${T('12', '6')} = 5 − 2 = 3`) },
      { say: 'Ez 5 pont: a közös nevező, a zárójelek felbontása, a rendezés, a megoldás és az ellenőrzés 1-1 pont. Aki plusz 25-öt írt, az x egyenlő 3 egész 2 tizenharmadot kapott, és a pontok nagy része elveszett.',
        show: [valasz('x = <b>7</b>'), pontok('közös nevező 1 + zárójelek 1 + 13x = 91: 1 + x = 7: 1 + ellenőrzés 1')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Ha az x mindkét oldalon tört', steps: [
      KARTYA('A harmadik 2024 októberéből: x plusz 3 per 4, plusz x plusz 1 per 5, egyenlő mínusz x per 2.', 3, 2, '2024. október · II. rész, 13. a)', 5,
        `Oldja meg a valós számok halmazán az alábbi egyenletet!\n${T('x + 3', '4')} + ${T('x + 1', '5')} = −${T('x', '2')}`),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'A nevezők 4, 5 és 2. A legkisebb közös többszörös 20. Mindkét oldalt megszorzom 20-szal.', show: lev(`${T('x + 3', '4')} + ${T('x + 1', '5')}`, `−${T('x', '2')}`, '· 20') },
      { say: 'Az első törtből 5-ször x plusz 3, a másodikból 4-szer x plusz 1, a jobb oldalból mínusz 10x.', show: lev('5(x + 3) + 4(x + 1)', '−10x', 'zárójelbontás') },
      { say: 'Felbontva 5x plusz 15 plusz 4x plusz 4. Összevonok: 9x plusz 19.', show: [lev('5x + 15 + 4x + 4', '−10x', 'összevonás'), lev('9x + 19', '−10x', '+ 10x,   − 19')] },
      { say: 'Az x-eket balra gyűjtöm, a 19-et átviszem: mindkét oldalhoz hozzáadok 10x-et, és kivonok 19-et. 19x egyenlő mínusz 19.', show: lev('19x', '−19', ': 19') },
      { say: 'Osztok 19-cel. Az eredmény negatív szám, ez nem hiba: x egyenlő mínusz 1.', show: lev('x', '−1') },
      { say: 'Ellenőrzés: a bal oldal 2 per 4 plusz 0 per 5, az 0,5. A jobb oldal mínusz mínusz 1 per 2, az is 0,5.', show: ELL(`x = −1 → bal oldal: ${T('2', '4')} + ${T('0', '5')} = 0,5, jobb oldal: −${T('−1', '2')} = 0,5`) },
      { say: 'Ez 5 pont: a közös nevezőre hozás 2, a rendezés 1, a megoldás 1, az ellenőrzés 1 pont.', show: [valasz('x = <b>−1</b>'), pontok('közös nevező 2 + 9x + 19 = −10x: 1 + x = −1: 1 + ellenőrzés 1')] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Taxi', steps: [
      KARTYA('A negyedik egy rövid szöveges feladat 2021 októberéből. A taxi alapdíja 700 forint, a kilométerdíj kilométerenként 300 forint. Hány kilométert utaztunk, ha a viteldíj 2275 forint?', 4, 1, '2021. október · II. rész, 13. b)', 2,
        'Egy kisvárosban a taxi viteldíja az alapdíj és a kilométerdíj összege. Az alapdíj <b>700 Ft</b>, a kilométerdíj kilométerenként <b>300 Ft</b>. (A taxióra folyamatosan pörög, nemcsak egész kilométerenként mér.)\nHány kilométert utaztunk taxival, ha a viteldíj <b>2275 Ft</b>?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Legyen x a megtett út kilométerben. A viteldíj az alapdíj plusz a kilométerdíj: 700 plusz 300-szor x, és ez 2275.', show: [sor('blue', '•', 'x: a megtett út (km)'), lev('700 + 300x', '2275', '− 700')] },
      { say: 'Mindkét oldalból kivonok 700-at: 300x egyenlő 1575.', show: lev('300x', '1575', ': 300') },
      { say: 'Osztok 300-zal: x egyenlő 5,25.', show: lev('x', '5,25') },
      { say: 'Ellenőrzés: 300-szor 5,25 az 1575, plusz 700, az 2275.', show: ELL('700 + 300 · 5,25 = 700 + 1575 = 2275 Ft') },
      { say: 'Tehát 5,25 kilométert utaztunk. Az egyenletért és az eredményért 1-1 pont jár.', show: [valasz('<b>5,25 km</b>-t utaztunk.'), pontok('egyenlet 1 + 5,25 km: 1')] },
      { say: 'Itt a tört eredmény jó, mert a taxióra folyamatosan mér. Ezért írja ezt a feladat!', show: jegyzet('A taxióra folyamatosan mér, így 5,25 km is lehet válasz.') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Golyók a dobozban', steps: [
      KARTYA('Az ötödik 2023 októberéből. Egy dobozban 10 piros és néhány zöld golyó van. Ha egyet húzunk, kétharmad a valószínűsége, hogy piros. Hány zöld golyó van a dobozban?', 5, 1, '2023. október · I. rész, 7. feladat', 2,
        `Egy dobozban <b>10 piros</b> és néhány zöld golyó van. Tudjuk, hogy ha egy golyót kihúzunk véletlenszerűen a dobozból, akkor annak a valószínűsége, hogy a golyó piros, ${T('2', '3')}.\nHány zöld golyó van a dobozban?`),
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Legyen z a zöld golyók száma. Összesen 10 plusz z golyó van, ebből 10 piros. A valószínűség 10 per 10 plusz z, és ez kétharmad.', show: [sor('blue', '•', 'z: a zöld golyók száma'), lev(T('10', '10 + z'), T('2', '3'), '· 3(10 + z)')] },
      { say: 'Szorzok mindkét nevezővel: 30 egyenlő 2-szer 10 plusz z.', show: lev('30', '2(10 + z)', 'zárójelbontás') },
      { say: 'Vagyis 30 egyenlő 20 plusz 2z. Kivonok 20-at: 10 egyenlő 2z.', show: [lev('30', '20 + 2z', '− 20'), lev('10', '2z', ': 2')] },
      { say: 'Osztok 2-vel: 5 egyenlő z.', show: lev('5', 'z') },
      { say: 'Fejben is megy: ha a golyók kétharmada 10, akkor az egész 15. A zöld 5.', show: jegyzet('Fejben: a 2/3 rész 10 golyó   ⟶   összesen 15   ⟶   zöld: 5') },
      { say: 'Ellenőrzés: 10 per 15 az tényleg kétharmad.', show: ELL(`${T('10', '15')} = ${T('2', '3')}`) },
      { say: 'A dobozban 5 zöld golyó van. Ez 2 pont, és 1 pont már azért is jár, ha kiderül, hogy 15 golyó van összesen.', show: [valasz('<b>5</b> zöld golyó van.'), pontok('összesen 15 golyó: 1 + 5 zöld: 1')] },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Gondoltam egy számra', steps: [
      KARTYA('A hatodik 2020 októberéből. Gondoltam egy számra. A szám feléből kivontam 5-öt, a különbséget megszoroztam 4-gyel, majd hozzáadtam 8-at. Így éppen az eredeti számot kaptam. Melyik számra gondoltam?', 6, 2, '2020. október · II. rész, 13. a)', 5,
        'Gondoltam egy számra. A szám feléből kivontam 5-öt, a különbséget megszoroztam 4-gyel, majd az így kapott számhoz hozzáadtam 8-at. Így éppen az eredeti számot kaptam eredményül.\nMelyik számra gondoltam?'),
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Lefordítom a szöveget lépésenként. A gondolt szám x. A fele x per 2. Ebből kivonok 5-öt. A különbséget szorzom 4-gyel: ide kell a zárójel! Aztán plusz 8.', show: sor('blue', '•', `x   ⟶   ${T('x', '2')}   ⟶   ${T('x', '2')} − 5   ⟶   (${T('x', '2')} − 5) · 4   ⟶   (${T('x', '2')} − 5) · 4 + 8`) },
      { say: 'És ez éppen az eredeti szám: egyenlő x. Felbontom a zárójelet.', show: lev(`(${T('x', '2')} − 5) · 4 + 8`, 'x', 'zárójelbontás') },
      { say: 'x per 2-ször 4 az 2x, 5-ször 4 az 20. 2x mínusz 20 plusz 8 egyenlő x. Összevonok.', show: lev('2x − 20 + 8', 'x', 'összevonás') },
      { say: '2x mínusz 12 egyenlő x. Mindkét oldalból kivonok x-et, és hozzáadok 12-t: x egyenlő 12.', show: [lev('2x − 12', 'x', '− x,   + 12'), lev('x', '12')] },
      { say: 'Ellenőrzés a szöveg alapján: a 12 fele 6, mínusz 5 az 1, szorozva 4-gyel az 4, plusz 8 az 12. Pont az eredeti szám!', show: ELL('12 ⟶ 6 ⟶ 1 ⟶ 4 ⟶ 12 ✓') },
      { say: 'A gondolt szám a 12. Ez 5 pont: az egyenlet 2, a zárójel felbontása 1, a megoldás 1, a szöveg szerinti ellenőrzés 1 pont. Ha csak kitalálod és ellenőrzöd, legfeljebb 2 pontot kapsz.',
        show: [valasz('A gondolt szám a <b>12</b>.'), pontok('egyenlet 2 + zárójel 1 + x = 12: 1 + ellenőrzés 1')] },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a tégla', steps: [
      { say: 'És itt a videó eleji kérdés! Egy tégla 1 kilogramm, meg egy fél tégla. Legyen x egy tégla tömege. Az egyenlet: x egyenlő 1 plusz x per 2.', show: [sor('blue', '•', 'x: egy tégla tömege (kg)'), lev('x', `1 + ${T('x', '2')}`, `− ${T('x', '2')}`)] },
      { say: 'Vonjunk ki mindkét oldalból x per 2-t! A fél tégla 1 kilogramm. Aztán szorzok 2-vel.', show: [lev(T('x', '2'), '1', '· 2'), lev('x', '2')] },
      { say: 'Tehát egy egész tégla 2 kilogramm.', show: valasz('Egy tégla <b>2 kg</b>.') },
      { say: 'Ellenőrzés: 1 kilogramm meg egy fél tégla, az 1 meg 1, vagyis tényleg 2.', show: ELL('1 + 2 : 2 = 2 ✓') },
      { say: 'A másfél kilogramm azért rossz, mert akkor a fél tégla 0,75 lenne, és 1 plusz 0,75 nem másfél. Ha leírod az egyenletet, nem csap be a szöveg!', show: jegyzet('Az ösztönös válasz (1,5 kg) az ellenőrzésen elbukik: 1 + 0,75 ≠ 1,5.') },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Hány ötöst kapott?', steps: [
      KARTYA('A hetedik 2023 októberéből. Janka történelemből az első három jegyére 3-ast, 3-ast és 4-est kapott, utána már csak ötöst. Hány ötöst kapott, ha a tanév végén éppen 4,5 lett az átlaga?', 7, 2, '2023. október · II. rész, 16. a)', 4,
        'Az előző tanévben Janka történelemből kapott első három jegye <b>3, 3, 4</b> volt. A tanév hátralevő részében már csak ötösöket kapott.\nHány ötöst kapott összesen történelemből Janka, ha tudjuk, hogy a tanév végén éppen <b>4,5</b> lett az átlaga?'),
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Legyen n az ötösök száma. A jegyek összege 3 plusz 3 plusz 4 plusz 5n, a jegyek száma 3 plusz n. Az átlag ezek hányadosa.', show: [sor('blue', '•', 'n: az ötösök száma      a jegyek száma: 3 + n'), lev(T('3 + 3 + 4 + 5n', '3 + n'), '4,5', '· (3 + n)')] },
      { say: 'Szorzok a nevezővel: 10 plusz 5n egyenlő 4,5-ször 3 plusz n.', show: lev('10 + 5n', '4,5(3 + n)', 'zárójelbontás') },
      { say: 'A jobb oldal 13,5 plusz 4,5n. Mindkét oldalból kivonok 4,5n-et és 10-et.', show: lev('10 + 5n', '13,5 + 4,5n', '− 4,5n,   − 10') },
      { say: '0,5n egyenlő 3,5. Osztok 0,5-del, vagyis megduplázom: n egyenlő 7.', show: [lev('0,5n', '3,5', ': 0,5'), lev('n', '7')] },
      { say: 'Ellenőrzés: 10 plusz 35 az 45, és 10 jegy van. 45 per 10 az 4,5.', show: ELL(`${T('3 + 3 + 4 + 7 · 5', '10')} = ${T('45', '10')} = 4,5`) },
      { say: 'Janka 7 ötöst kapott. Ez 4 pont: az egyenlet 2, a rendezés 1, a megoldás 1 pont.', show: [valasz('Janka <b>7</b> ötöst kapott.'), pontok('egyenlet 2 + rendezés 1 + n = 7: 1')] },
      { say: 'Tipikus hiba: a nevezőbe csak n kerül, és kimarad az első három jegy. Az átlagnál mindig az összes jegyet számold!', show: jegyzet('A nevező 3 + n, nem n: az első három jegy is számít!') },
    ] },
    // 17
    { kicker: '8. feladat', title: 'Közös munka', steps: [
      KARTYA('A nyolcadik 2020 májusából. Róbert egy járdaszakaszt egyedül 20 óra alatt burkolna le, Sándor ugyanezt 30 óra alatt. Mennyi idő alatt végeznek, ha együtt dolgoznak?', 8, 2, '2020. május · II. rész, 18. c)', 4,
        'Róbert egy járdaszakaszt egyedül <b>20 óra</b> alatt burkolna le ezzel a kővel, Sándor ugyanazt a munkát egyedül <b>30 óra</b> alatt végezné el.\nMennyi idő alatt végeznek, ha együtt dolgoznak?'),
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Egy óra alatt Róbert a munka huszad részét végzi el, Sándor a harmincad részét.', show: sor('blue', '•', `1 óra alatt:   Róbert ${T('1', '20')} rész,   Sándor ${T('1', '30')} rész`) },
      { say: 'Legyen x az együtt dolgozott órák száma. x óra alatt a két rész összege az egész munka, vagyis 1. Szorzok 60-nal.', show: lev(`${T('x', '20')} + ${T('x', '30')}`, '1', '· 60') },
      { say: '3x plusz 2x egyenlő 60, vagyis 5x egyenlő 60.', show: [lev('3x + 2x', '60', 'összevonás'), lev('5x', '60', ': 5')] },
      { say: 'Osztok 5-tel: x egyenlő 12.', show: lev('x', '12') },
      { say: 'Ellenőrzés: 12 óra alatt Róbert a munka 12 huszad részét, Sándor 12 harmincad részét végzi el. Ez 0,6 plusz 0,4, vagyis pont az egész.', show: ELL(`${T('12', '20')} + ${T('12', '30')} = 0,6 + 0,4 = 1`) },
      { say: 'Együtt 12 óra alatt végeznek. Ez 4 pont: a két óránkénti rész 1-1, az egyenlet 1, a megoldás 1 pont.', show: [valasz('Együtt <b>12 óra</b> alatt végeznek.'), pontok('1/20 és 1/30: 1 + 1 + egyenlet 1 + 12 óra: 1')] },
      { say: 'A leggyakoribb rossz válasz a 25 óra, az átlaguk. De ketten gyorsabbak, mint a gyorsabbik egyedül! Az eredménynek 20 óránál kevesebbnek kell lennie.', show: jegyzet('Nem (20 + 30) : 2 = 25! Együtt gyorsabbak: kevesebb, mint 20 óra.') },
    ] },
    // 19
    { kicker: '9. feladat', title: 'Bérlet vagy jegy?', steps: [
      KARTYA('Az utolsó 2023 októberéből, ez a legnehezebb. A havi tanulóbérlet 2140 forint. Egy menetjegy 280 forint, de automatából 5 százalék kedvezmény jár rá. Ábel annyiszor utazott, hogy jobban megérte a bérlet. Ha eggyel kevesebbszer utazott volna, olcsóbb lett volna a jegy. Hányszor utazott?', 9, 3, '2023. október · II. rész, 17. c)', 4,
        '2022 januárjában egy havi vasúti tanulóbérlet ára 30 km-es távolságra <b>2140 Ft</b> volt. Ugyanerre a távolságra egy tanulónak a menetjegy ára <b>280 Ft</b> volt, amelyből <b>5%</b> kedvezményt kapott az utas, ha jegykiadó automatából vásárolta meg a jegyet.\nÁbel ebben a hónapban többször utazott vonattal ezen a távolságon, így már jobban megérte neki havi tanulóbérletet venni. Ha eggyel kevesebbszer utazott volna, akkor viszont olcsóbb lett volna egyesével (automatából) jegyeket vásárolnia.\nHányszor utazott ebben a hónapban Ábel ezen a 30 km-es távolságon?'),
    ] },
    // 20
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'Először egy jegy ára: 280-nak a 95 százaléka, az 266 forint.', show: sor('blue', '•', 'egy jegy automatából:   280 · 0,95 = 266 Ft      n: az utazások száma') },
      { say: 'Legyen n az utazások száma. Az, hogy a bérlet megérte, azt jelenti: n jegy többe kerülne, mint a bérlet. Ez egy egyenlőtlenség! 266n nagyobb, mint 2140.', show: lev('266n', '2140', ': 266,  a jel marad', { jel: '&gt;' }) },
      { say: 'Osztok 266-tal, ami pozitív, így marad az irány: n nagyobb, mint kb. 8,05.', show: lev('n', `${T('2140', '266')} ≈ 8,05`, null, { jel: '&gt;' }) },
      { say: 'A második feltétel: eggyel kevesebb, vagyis 8 utazásnál még a jegy volt olcsóbb. Tényleg: 8 jegy 2128 forint, ez kevesebb, mint 2140.', show: ELL('8 jegy: 2128 Ft &lt; 2140 Ft,      9 jegy: 2394 Ft &gt; 2140 Ft') },
      { say: 'Az n egész szám, és nagyobb, mint 8,05, tehát legalább 9. Több sem lehet: ha 10-szer utazott volna, akkor 9 utazásnál is a bérlet lett volna olcsóbb. Ábel 9-szer utazott.', show: valasz('Ábel <b>9</b>-szer utazott.') },
      { say: 'Ez 4 pont: a 266 forint, az egyenlőtlenség, az n nagyobb 8,05, és a 9-es válasz 1-1 pont. A szöveges feladat itt egyenlőtlenségre vezetett, és a végén egész számra kellett gondolni.',
        show: pontok('266 Ft: 1 + 2140 &lt; 266n: 1 + n &gt; 8,05: 1 + 9-szer: 1') },
    ] },
    // 21
    { kicker: 'További gyakorlás', title: 'Még két törtes egyenlet', steps: [
      { say: 'Ha még gyakorolnál, itt van két hasonló érettségi feladat. 2022 októberéből: x per 2 plusz x mínusz 1 per 3 egyenlő 8.', show: sor('blue', '1', `2022. október, 13. a):   ${T('x', '2')} + ${T('x − 1', '3')} = 8      (4 pont)`) },
      { say: 'És 2025 májusából: x plusz 8 per 20, plusz x mínusz 5 per 25, egyenlő 2.', show: sor('purple', '2', `2025. május, 13. a):   ${T('x + 8', '20')} + ${T('x − 5', '25')} = 2      (5 pont)`) },
      { say: 'Az eredmények, hogy ellenőrizni tudd: az elsőnél x egyenlő 10, a másodiknál x egyenlő 20.', show: valasz('1.  x = <b>10</b>          2.  x = <b>20</b>') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Törtes egyenletnél a közös nevezővel minden tagot szorozz, és a számlálót tedd zárójelbe.', show: sor('blue', '1', 'közös nevező: <b>minden tagot</b> szorozz, a számláló zárójelbe') },
      { say: 'Szöveges feladatnál írd le, mit jelöl x, és fordítsd le a szöveget lépésenként.', show: sor('purple', '2', 'x jelentése ⟶ lépésenként lefordítva ⟶ egyenlet') },
      { say: 'Az ellenőrzés sok feladatnál külön pontot ér, szöveges feladatnál a szöveg alapján.', show: sor('green', '3', 'ellenőrzés: ez is pont!') },
      { say: 'Közös munkánál az egy óra alatt elvégzett részeket add össze, ne az időket.', show: sor('amber', '4', `közös munka: ${T('x', 't₁')} + ${T('x', 't₂')} = 1`) },
      { say: 'És ha a kérdés darabszám, a végén egész számot keress.', show: sor('red', '5', 'darabszám ⟶ egész szám a válasz') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: kilenc érettségi feladat, 35 pont! Jöjjön a házi kihívás: 400 gramm 25 százalékos sóoldathoz hány gramm vizet kell önteni, hogy 20 százalékos legyen?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: '400 g 25%-os sóoldathoz hány gramm vizet kell önteni, hogy 20%-os sóoldatot kapjunk?' } },
      { say: 'Segítség: a víz 0 százalékos, és a só mennyisége nem változik.', show: jegyzet('Tipp: a vízben 0 g só van – a só tömege nem változik!') },
      { say: 'Ezzel az elsőfokú egyenletek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az elsőfokú egyenletek! 💪') },
    ] },
  ],
};
