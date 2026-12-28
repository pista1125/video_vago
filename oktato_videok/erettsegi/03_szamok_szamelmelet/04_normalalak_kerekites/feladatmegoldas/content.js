// Érettségi · 3. Számok és számelmélet · 3.4 Normálalak, kerekítés, becslés · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból (8 feladat, 31 pont). Párja: ../tananyag. Hangfájlok: 02 … 22.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const T = (k) => `10<sup>${k}</sup>`;
const BECSLES = (html) => sor('cyan', '≈', '<b>Becslés:</b> ' + html);

// Táblázat svg-ben (2025. május 16.): fejléc + sorok; a hiányzó cellában „?” (kulcs: q{r}_{c}), a válasz rejtve (kulcs: a{r}_{c}).
//   A cellák háttere színezhető: kulcs c{r}_{c}. L: [['címke', 'adat' | ['?', 'válasz'], …], …]
function tablazat(fej, L) {
  const W0 = 600, W1 = 200, H = 82, y0 = 10, X = (c) => (c === 0 ? 10 : 10 + W0 + (c - 1) * W1), Wc = (c) => (c === 0 ? W0 : W1);
  let b = fej.map((s, c) => `<rect x="${X(c)}" y="${y0}" width="${Wc(c)}" height="${H}" fill="${A.INK}" stroke="#fff" stroke-width="3"/>` + (s ? A.tx(X(c) + Wc(c) / 2, y0 + H / 2, s, 38, { c: '#fff' }) : '')).join('');
  L.forEach((sor, r) => sor.forEach((v, c) => {
    const y = y0 + (r + 1) * H, k = `${r}_${c}`, hiany = Array.isArray(v);
    b += A.resz('c' + k, `<rect data-sz="" x="${X(c)}" y="${y}" width="${Wc(c)}" height="${H}" fill="#fff" stroke="#c3cde6" stroke-width="3"/>`
      + (hiany ? '' : A.tx(c === 0 ? X(c) + 18 : X(c) + Wc(c) / 2, y + H / 2, v, c === 0 ? 34 : 40, { a: c === 0 ? 'start' : 'middle' })));
    if (hiany) b += A.resz('q' + k, A.tx(X(c) + Wc(c) / 2, y + H / 2, v[0], 46, { c: A.TON.red })) + A.resz('a' + k, A.tx(X(c) + Wc(c) / 2, y + H / 2, v[1], 40, { c: A.TON.green }), true);
  }));
  return A.svg(10 + W0 + (fej.length - 1) * W1 + 10, y0 + (L.length + 1) * H + 10, b);
}
const HIVAS = tablazat(['', '2002', '2007', '2012', '2017', '2022'], [
  ['hívások száma (millió db)', '4399', '7173', '8045', ['?', '7907'], '8577'],
  ['hívások időtartama (millió perc)', '5 080', '13 653', '18 001', '22 377', ['?', '28 390']],
  ['hívások átlagos ideje (perc)', '1,15', '1,90', ['?', '2,24'], '2,83', '3,31'],
]);

// 1 négyszögöl: egy 1 öl oldalú négyzet
const OL = A.svg(520, 470, A.resz('n', `<rect x="110" y="40" width="330" height="330" fill="#eef3ff" stroke="${A.VON}" stroke-width="6"/>` + A.tx(275, 205, '1 négyszögöl', 42))
  + A.tx(275, 415, '1 öl = ?', 44, { c: A.TON.red }) + A.tx(70, 205, '1 öl', 38, { c: A.TON.red })
  + A.resz('t', A.tx(275, 262, '≈ 3,597 m²', 42, { c: A.TON.blue }), true), 440);

module.exports = {
  id: 'erettsegi_3_4_normalalak_feladatmegoldas',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Normálalak, kerekítés – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted a normálalakot, a mértékegységeket és a kerekítést. Most nyolc igazi érettségi feladaton gyakoroljuk, összesen 31 pontért!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Ezek a pontok általában egy hosszabb feladat elején vannak, és nagyon könnyű elveszíteni őket egy rossz átváltással vagy kerekítéssel.',
      show: [{ t: 'emoji', e: '🎯', at: 0.1 }, { t: 'iras', text: 'olcsó pontok – ne hagyd ott!', at: 0.45 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül! A számológép most is kelleni fog.',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz tonna és liter, uncia és gramm, a Föld sebessége és a Neptunusz távolsága, egy régi mértékegység, és a végén egy táblázat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tonna, liter, gramm', szo: 'tonna' }, { html: 'Kerekítés a kérdés szerint', szo: 'uncia' },
        { html: 'Normálalak a csillagászatban', szo: 'neptunusz' }, { html: 'Táblázat hiányzó adatai', szo: 'táblázat' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.4', title: 'Normálalak, kerekítés – érettségi feladatok', steps: [] },
    // 2–3
    ...ket({ kicker: '1. feladat', title: 'A tartálykocsi', steps: [
      { say: 'Egy vasúti tartálykocsi tömege üres tartállyal 23,8 tonna. Legfeljebb 60 ezer liter üzemanyagot szállíthat, és egy liter üzemanyag 0,85 kilogramm. Hány tonna a tartálykocsi tele tartállyal? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2023. október · I. rész, 9. feladat', 3, 'Egy vasúti tartálykocsi tömege üres tartállyal <b>23,8 tonna</b>. Ebben a tartálykocsiban maximum <b>60 000 liter</b> üzemanyagot szállíthatnak. Egy liter üzemanyag tömege <b>0,85 kg</b>. Hány tonna a tartálykocsi tömege tele tartállyal? Megoldását részletezze!')), telj(SZUNET().show)] },
      { say: 'Becslés: ha egy liter egy kiló lenne, az 60 tonna lenne. Kicsit kevesebb, kb. 50 tonna. Az egész kb. 75 tonna lesz.', show: BECSLES('60 000 l · ~1 kg ≈ 60 t,  kicsit kevesebb ⟶ összesen kb. 75 t') },
      { say: 'Az üzemanyag tömege: 60 ezerszer 0,85, az 51 ezer kilogramm. Ez 51 tonna.', show: [lev('üzemanyag', '60 000 · 0,85', 'térfogat · 1 liter tömege'), lev('', '51 000 kg', '1 t = 1000 kg'), lev('', '51 t')] },
      { say: 'Hozzáadjuk az üres kocsit: 51 meg 23,8, az 74,8 tonna.', show: [lev('tele kocsi', '51 + 23,8', 'üzemanyag + üres kocsi', { uj: true }), lev('', '74,8 t'), valasz('<b>74,8 tonna</b>')] },
      { say: 'A tipikus hiba: kilogrammot és tonnát összeadni. 51 ezer meg 23,8 nyilván nem lehet jó! Összeadás előtt hozd közös egységre!', show: pontok('51 000 kg: 1 + 51 t: 1 + 74,8 t: 1') },
    ] }),
    // 4–5
    ...ket({ kicker: '2. feladat', title: 'Uncia és gramm', steps: [
      { say: 'Emese egy angol szakácskönyvből süt. A recept szerint 5 uncia cukor kell, és tudjuk, hogy 1 kilogramm kb. 35,3 uncia. Hány gramm cukrot kell kimérnie, tíz grammra kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2024. október · II. rész, 16. b)', 3, 'A recept alapján <b>5 uncia</b> cukrot kell kimérni. Tudjuk, hogy <b>1 kilogramm körülbelül 35,3 unciának</b> felel meg. Hány gramm cukrot kell Emesének kimérnie? Válaszát <b>tíz grammra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Becslés: ezer grammban kb. 35 uncia van, tehát egy uncia kb. 30 gramm. Öt uncia kb. 150 gramm.', show: BECSLES('1000 g : 35 ≈ 30 g  ⟶  5 uncia ≈ 150 g') },
      { say: 'Pontosan: egy uncia ezer osztva 35,3-mal, kb. 28,3 gramm.', show: [lev('1 uncia', `${tort('1000', '35,3')} g`, '1000 g = 35,3 uncia'), lev('', '28,3 g', null, { jel: '≈' })] },
      { say: 'Öt uncia ennek ötszöröse, kb. 141,5 gramm. Tíz grammra kerekítve: 140 gramm.', show: [lev('5 uncia', '5 · 28,3 g', null, { jel: '≈', uj: true }), lev('', '141,5 g'), valasz('tíz grammra kerekítve: <b>140 g</b>')] },
      { say: 'Ha 176,5 jött ki, akkor szoroztál osztás helyett. Az uncia kisebb egység a kilogrammnál, ezért 5 uncia sokkal kevesebb egy kilónál! A harmadik pont pedig csak a jó kerekítésért jár.', show: pontok('1 uncia ≈ 28,3 g: 1 + 141,5 g: 1 + 140 g: 1 (csak jó kerekítéssel)') },
    ] }),
    // 6–7
    ...ket({ kicker: '3. feladat', title: 'Törölközők százasokra kerekítve', steps: [
      { say: 'Egy textilgyár 500 járókelőt kérdezett meg, milyen színű törölközőt vennének. Kék 176, sárga 153, piros 124, zöld 47. Ha ilyen arányban gyártanak összesen 10 ezer darabot, mennyi lesz az egyes színekből, százasokra kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 1, '2020. május · II. rész, 15. a)', 3, 'A felmérésben a válaszok száma: kék <b>176</b>, sárga <b>153</b>, piros <b>124</b>, zöld <b>47</b> (összesen 500). A gyár a válaszoknak megfelelő arányban gyárt. Számítsa ki, hogy hány kék, sárga, piros, illetve zöld törölközőt gyártottak, ha összesen <b>10 000 darab</b> készült! A darabszámokat <b>százasokra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'A 10 ezer a 500-nak a hússzorosa. Tehát minden válaszszámot hússzal szorzunk.', show: sor('indigo', '×', '10 000 : 500 = 20   ⟶   minden szám · 20') },
      { say: 'Kék: 3520, ez 3500. Sárga: 3060, ez 3100, mert a tízes 6, felfelé kerekítünk.', show: [sor('blue', '🔵', 'kék: 176 · 20 = 3520 ≈ <b>3500</b>'), sor('amber', '🟡', 'sárga: 153 · 20 = 3060 ≈ <b>3100</b>')] },
      { say: 'Piros: 2480, ez 2500. Zöld: 940, ez 900.', show: [sor('red', '🔴', 'piros: 124 · 20 = 2480 ≈ <b>2500</b>'), sor('green', '🟢', 'zöld: 47 · 20 = 940 ≈ <b>900</b>')] },
      { say: 'Két pont a pontos darabszámokért, egy a kerekítésért. Itt a kerekített számok összege is pont 10 ezer, de ez nem mindig van így, nem kell vele foglalkoznod.', show: pontok('3520, 3060, 2480, 940: 2 + százasokra kerekítve: 1') },
    ] }),
    // 8–9
    ...ket({ kicker: '4. feladat', title: 'Szőlőlé tasakban', steps: [
      { say: '1 liter szőlőlé 1,3 kilogramm szőlőből készül, és 5 literes tasakokba töltik. Hány teli tasak szőlőlé készül 4,7 tonna szőlőből? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2022. május · II. rész, 15. a)', 4, '1 liter szőlőlé <b>1,3 kg</b> szőlő felhasználásával készül. Az elkészült szőlőlevet <b>5 literes</b> műanyag tasakokba töltik. Hány <b>teli tasak</b> szőlőlé készül <b>4,7 tonna</b> szőlőből?')), telj(SZUNET().show)] },
      { say: 'Becslés: ha 1 kiló kellene literenként, 4700 liter lenne, abból 940 tasak. Mivel 1,3 kiló kell, ennél kevesebb, kb. 700.', show: BECSLES('4700 l : 5 ≈ 940 tasak, de 1,3 kg/l ⟶ kevesebb, kb. 700') },
      { say: 'Először egységesítünk: 4,7 tonna az 4700 kilogramm. Ebből 4700 osztva 1,3-mal, kb. 3615,4 liter szőlőlé lesz.', show: [lev('szőlő', '4,7 t = 4700 kg', '1 t = 1000 kg'), lev('szőlőlé', tort('4700', '1,3'), 'szőlő : 1,3', { uj: true }), lev('', '3615,4 liter', null, { jel: '≈' })] },
      { say: 'Ezt osztjuk 5-tel: 723 egész valahány. Teli tasakot kérdeznek, tehát lefelé kerekítünk: 723 tasak. Itt akkor is lefelé kellene, ha 723,9 jönne ki!', show: [lev('tasakok', tort('3615,4', '5'), 'szőlőlé : 5', { uj: true }), lev('', '723,1', 'csak a teli tasak számít: lefelé', { jel: '≈' }), valasz('<b>723 teli tasak</b>')] },
      { say: 'A pontozás: egy pont az átváltásért, kettő a literekért, egy a tasakokért.', show: pontok('4700 kg: 1 + 3615,4 liter: 2 + 723 tasak: 1') },
    ] }),
    // 10
    { kicker: '4. feladat', title: '4. b): hány literes a doboz?', steps: [
      { say: 'Az 5 literes tasakot téglatest alakú papírdobozba teszik. A doboz élei 12, 20 és 25 centiméteresek. Hány literes a doboz? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 1, '2022. május · II. rész, 15. b)', 3, 'Az 5 literes tasakot téglatest alakú papírdobozba teszik. A doboz éleinek hossza <b>12 cm, 20 cm és 25 cm</b>. Hány literes a doboz?')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A térfogat: 12-szer 20-szor 25, az 6000 köbcentiméter.', show: [lev('V', '12 · 20 · 25', 'V = a · b · c'), lev('', '6000 cm³', ': 1000   (1 dm³ = 1000 cm³)')] },
      { say: 'Ezer köbcentiméter egy liter, tehát a doboz 6 literes. Logikus is: az 5 literes tasak belefér.', show: [lev('', '6 dm³', '1 dm³ = 1 liter'), valasz('<b>6 liter</b>')] },
      { say: 'Egy trükk: ha rögtön deciméterben számolsz, 1,2-szer 2-szer 2,5, akkor egyből litert kapsz.', show: jegyzet('Deciméterben számolva rögtön liter: 1,2 · 2 · 2,5 = 6 dm³') },
      { say: 'Két pont a térfogatért, egy a literért.', show: pontok('6000 cm³: 2 + 6 liter: 1') },
    ] },
    // 11–12
    ...ket({ kicker: '5. feladat', title: 'A Föld sebessége', steps: [
      { say: 'A Föld Nap körüli pályájának hossza kb. 939 millió kilométer, és egy kört kb. 365,25 nap alatt tesz meg. Hány kilométer per óra a Föld átlagsebessége? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2020. október · II. rész, 16. a)', 3, 'A Föld Nap körüli pályájának hossza kb. <b>939 millió km</b>. A Föld egy teljes Nap körüli „kört” kb. <b>365,25 nap</b> alatt tesz meg. Számítsa ki, hogy hány <b>km/h</b> a Föld átlagsebessége egy teljes kör megtétele során!')), telj(SZUNET().show)] },
      { say: 'Kilométer per órát kérdeznek, ezért az időt órában kell megadni. 365,25-ször 24, az 8766 óra.', show: [lev('t', '365,25 · 24', '1 nap = 24 óra'), lev('', '8766 óra')] },
      { say: 'Becslés normálalakkal: kb. 10 a kilencediken kilométer, osztva kb. 10 a negyedikennel óra. Ez kb. 10 az ötödiken, vagyis 100 ezer kilométer per óra körül lesz.', show: BECSLES(`${T(9)} : ${T(4)} = ${T(5)} km/h körül`) },
      { say: 'A sebesség út osztva idővel: 939 millió osztva 8766-tal.', show: [lev('v', tort('s', 't'), 'út : idő', { uj: true }), lev('', tort('939 000 000', '8766'), 's = 939 millió km')] },
      { say: 'Ez kb. 107 118 kilométer per óra. Óránként több mint százezer kilométer!', show: [lev('', '107 118 km/h', null, { jel: '≈' }), valasz('kb. <b>107 118 km/h</b>')] },
      { say: 'Mindhárom lépés egy-egy pont: az óra, a képlet, és az eredmény.', show: pontok('8766 óra: 1 + v = s : t: 1 + 107 118 km/h: 1') },
    ] }),
    // 13–14
    ...ket({ kicker: '5. feladat', title: '5. b): a Neptunusz normálalakban', steps: [
      { say: 'A Neptunusz kb. 4,2 fényóra távolságra van a Naptól. A fényóra az a távolság, amit a fény egy óra alatt megtesz. A fény másodpercenként kb. 300 ezer kilométert tesz meg. Mennyi ez kilométerben, normálalakban? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2020. október · II. rész, 16. b)', 3, 'A Neptunusz kb. <b>4,2 fényóra</b> távolságra van a Naptól. (A fényóra az a távolság, melyet a fény egy óra alatt megtesz.) Számítsa ki a Neptunusz kilométerben mért távolságát a Naptól! Válaszát <b>normálalakban</b> adja meg! (A fény egy másodperc alatt kb. <b>300 000 km</b>-t tesz meg.)')), telj(SZUNET().show)] },
      { say: 'A sebesség másodpercben van, ezért az időt is másodpercben kell megadni: 4,2-szer 60-szor 60, az 15 120 másodperc.', show: [lev('t', '4,2 · 60 · 60', '1 óra = 3600 s'), lev('', '15 120 s')] },
      { say: 'Az út sebesség szorozva idővel: 300 ezerszer 15 120. Normálalakban könnyebb: 3-szor 10 az ötödiken, szorozva 1,512-szer 10 a negyedikennel, az 4,536-szor 10 a kilencediken.', show: [lev('s', 'v · t', 'sebesség · idő', { uj: true }), lev('', `3 · ${T(5)} · 1,512 · ${T(4)}`, '3 · 1,512 = 4,536,   5 + 4 = 9'), lev('', `4,536 · ${T(9)} km`)] },
      { say: 'Ha a gép kiírja, hogy 4 536 000 000, akkor a vesszőt kilenc hellyel kell balra tolni.',
        show: A.abra('v', A.vesszo('4536000000', 10, 1, { s: 80, ered: `≈ 4,5 · 10${A.fel(9, 66)} km` }), 'a 4536000000 számjegyei, a vessző kilencet ugrik balra') },
      { say: 'Egy, kettő, három, és így tovább, kilenc. A távolság kb. 4,5-ször 10 a kilencediken kilométer.', show: cs('v', { mutat: ['u1+c1', 'u2+c2', 'u3+c3', 'u4+c4', 'u5+c5', 'u6+c6', 'u7+c7', 'u8+c8', 'u9+c9', 'ered'], mozgat: { v: [A.vesszoDx(-9, { s: 80 }), 0] }, szin: [['d4+d5+d6+d7+d8+d9', 'szurke']] }) },
      { say: 'Pontonként: a másodpercek, a szorzás, és a normálalak. Ha csak annyit írsz, hogy 4 536 000 000, az utolsó pont elveszett!', show: pontok('15 120 s: 1 + szorzás: 1 + 4,5 · 10<sup>9</sup> km: 1') },
    ] }),
    // 15–16
    ...ket({ kicker: '6. feladat', title: 'Hány méter egy öl?', steps: [
      { say: 'A négyszögöl régi mértékegység: egy 1 öl oldalú négyzet területe. Tudjuk, hogy egy hektár, vagyis 10 ezer négyzetméter, kb. 2780 négyszögöl. Hány méter egy öl? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 2, '2023. május · II. rész, 18. b)', 3, 'A négyszögöl a mai napig használt (nem hivatalos) mértékegység a telkek, szántóföldek területének mérésére. <b>1 négyszögöl</b> egyenlő az <b>1 öl oldalhosszúságú négyzet</b> területével. Tudjuk, hogy egy hektár (<b>10 000 m²</b>) kb. <b>2780 négyszögöl</b>. Számítsa ki, hogy egy öl hány méter!')), telj(SZUNET().show)] },
      { say: 'Rajzoljuk le! Egy négyszögöl egy négyzet, aminek az oldala 1 öl. Az oldalt keressük.', show: { ...A.abra('o', OL, 'egy 1 öl oldalú négyzet, a területe 1 négyszögöl'), w: 460, bal: true } },
      { say: 'Egy négyszögöl hány négyzetméter? 10 ezer osztva 2780-nal, kb. 3,597 négyzetméter.', show: [cs('o', { mutat: ['t'] }), lev('1 négyszögöl', `${tort('10 000', '2780')} m²`), lev('', '3,597 m²', null, { jel: '≈' })] },
      { say: 'Ez egy négyzet területe. Ha az oldala a, akkor a négyzet egyenlő 3,597. Gyököt vonok: a kb. 1,9 méter.', show: [lev('a<sup>2</sup>', '3,597', '√   (a > 0)', { uj: true }), lev('a', '1,9', null, { jel: '≈' }), valasz('1 öl ≈ <b>1,9 m</b>')] },
      { say: 'A tipikus hiba: megállni a 3,6-nál. Az terület, nem hosszúság! Becslésnek is jó: egy öl nagyjából egy kinyújtott karú ember fesztávja, kb. 2 méter.', show: pontok('3,597 m²: 1 + √ ⟶ 1,9 m: 2') },
    ] }),
    // 17–18
    ...ket({ kicker: '7. feladat', title: 'Viharjelzés óra:perc alakban', steps: [
      { say: 'A Balaton középső medencéjére 2025-ben 115 alkalommal adtak ki másodfokú viharjelzést, ezek összesen 668 órán át voltak érvényben. Átlagosan mennyi ideig tartott egy, óra:perc alakban, egész percre kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 2, '2026. május · II. rész, 16. b)', 3, 'A 2025-ös viharjelzési időszakban a Balaton középső medencéjére […] <b>115 alkalommal</b> adtak ki másodfokú viharjelzést, amelyek összesen <b>668 órán</b> át voltak érvényben. Határozza meg, hogy átlagosan mennyi ideig volt érvényben egy másodfokú viharjelzés ebben az időszakban! Válaszát órában és percben (<b>óra:perc alakban</b>), <b>egész percre kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: '668 osztva 115-tel, kb. 5,81 óra. Ez 5 egész óra, és még 0,81 óra.', show: [lev('átlag', `${tort('668', '115')} óra`, 'összes idő : darabszám'), lev('', '5,81 óra', '5 óra + 0,81 óra', { jel: '≈' })] },
      { say: 'A 0,81 óra nem 81 perc! Egy óra 60 perc, tehát 0,81-szer 60, az 48,6 perc. Egész percre kerekítve 49.', show: [lev('0,81 óra', '0,81 · 60 perc', '1 óra = 60 perc', { uj: true }), lev('', '48,6 perc ≈ 49 perc', 'egész percre')] },
      { say: 'Az átlagos hossz tehát 5 óra 49 perc.', show: valasz('<b>5:49</b>   (5 óra 49 perc)') },
      { say: 'A leggyakoribb hiba az 5:81, vagy az 5:8. Az órát hatvanas váltással kell perccé alakítani! A harmadik pont pedig csak a jó kerekítésért jár.', show: pontok('5,81 óra: 1 + 48,6 perc: 1 + 5:49: 1 (csak jó kerekítéssel)') },
    ] }),
    // 19
    { kicker: '8. feladat', title: 'A mobilhívások táblázata', steps: [
      { say: 'A táblázat a magyarországi mobilhívások számát, összidejét és átlagos idejét mutatja. Az átlagos idő két tizedesjegyre van kerekítve. Három adat hiányzik. Számítsd ki őket! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(8, 2, '2025. május · II. rész, 16. a)', 3, 'Az alábbi, hiányosan kitöltött táblázatban a magyarországi mobiltelefon-hívások száma, ezek összidőtartama és az ebből számított (<b>két tizedesjegyre kerekített</b>) átlagos hívásidő látható az adott években. Számítsa ki a táblázat <b>három hiányzó</b> adatát!')),
          A.abra('t', HIVAS, 'táblázat: a hívások száma, időtartama és átlagos ideje 2002 és 2022 között, három üres cellával'), SZUNET().show] },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: melyik melyikből jön?', steps: [
      { say: 'Az első kérdés: mi a kapcsolat a három sor között? Az átlagos idő az összidő osztva a hívások számával.', show: [A.abra('t', HIVAS, 'ugyanaz a táblázat'), kiemelt('blue', 'A kapcsolat', 'átlagos idő = időtartam : hívások száma')] },
      { say: '2012: 18 001 osztva 8045-tel, kb. 2,24 perc.', show: [cs('t', { szin: [['c1_3+c0_3', 'kek'], ['c2_3', 'sarga']], rejt: ['q2_3'], mutat: ['a2_3'] }), lev('18 001 : 8045', '2,24 perc', '2012: átlagos idő', { jel: '≈' })] },
      { say: '2017-ben a hívások száma hiányzik. Akkor fordítva: 22 377 osztva 2,83-mal, kb. 7907 millió.', show: [cs('t', { szin: [['c0_3+c1_3+c2_3', 'feher'], ['c1_4+c2_4', 'kek'], ['c0_4', 'sarga']], rejt: ['q0_4'], mutat: ['a0_4'] }), lev('22 377 : 2,83', '7907 millió', '2017: időtartam : átlagos idő', { jel: '≈' })] },
      { say: '2022-ben az időtartam hiányzik: 8577-szer 3,31, kb. 28 390 millió perc.', show: [cs('t', { szin: [['c0_4+c1_4+c2_4', 'feher'], ['c0_5+c2_5', 'kek'], ['c1_5', 'sarga']], rejt: ['q1_5'], mutat: ['a1_5'] }), lev('8577 · 3,31', '28 390 millió perc', '2022: hívások száma · átlagos idő', { jel: '≈' })] },
      { say: 'Érdekes: az útmutató 7894 és 7921 között bármit elfogad. Miért? Mert a 2,83 kerekített érték, a valódi átlag bárhol lehetett 2,825 és 2,835 között. Ezt a kerekítési intervallumot az emelt szintű videó részletesen megmutatja.',
        show: jegyzet('7894 és 7921 között bármi jó: a 2,83 maga is kerekített!') },
      { say: 'Mindhárom adat egy-egy pont.', show: pontok('2,24 perc: 1 + 7907 millió: 1 + 28 390 millió perc: 1') },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj ezeknél a feladatoknál?', steps: [
      { say: 'Nézzük, mit tanultunk! Számolás előtt becsülj: mekkora lesz kb. az eredmény?', show: sor('cyan', '1', 'előtte <b>becsülj</b>: mekkora lesz kb.?') },
      { say: 'Összeadás és osztás előtt hozd közös egységre a mennyiségeket. Az időnél a hatvanas váltásra figyelj!', show: sor('blue', '2', 'közös egység!   óra ⟶ perc: <b>· 60</b>') },
      { say: 'A kerekítést mindig a kérdés szerint csináld: tíz grammra, százasokra, egész percre. Teli tasakot lefelé.', show: sor('purple', '3', 'kerekíts <b>úgy, ahogy kérik</b>, és gondold végig az irányt') },
      { say: 'És a végén írd le a választ egész mondatban, mértékegységgel!', show: sor('green', '4', 'válasz mondatban, <b>mértékegységgel</b>') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat, 31 pont! Jöjjön a házi kihívás, ugyanabból a viharjelzéses feladatból: a teljes időszak hány százalékában volt érvényben valamilyen viharjelzés?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2026. május · II. rész, 16. a)', pont: 4, html: 'Nagyobb hazai tavainkon a viharjelzési időszak április 1-én 0 órától október 31-én 24 óráig tart. 2025-ben a Balaton középső medencéjére 147 alkalommal adtak ki elsőfokú viharjelzést, amelyek összesen <b>1319 órán</b> át voltak érvényben, míg 115 alkalommal másodfokút, amelyek összesen <b>668 órán</b> át. A 2025-ös viharjelzési időszak teljes időtartamának <b>hány százalékában</b> volt érvényben valamilyen (első- vagy másodfokú) viharjelzés? (Az április, a június és a szeptember 30, a másik négy érintett hónap 31 napos.)' } },
      { say: 'Segítség: először számold meg, hány nap az időszak, és váltsd át órára! Becslésnek: nagyjából 2000 óra jelzés kb. 5000 órából. Ha nálad nem 40 százalék körüli szám jön ki, nézd át az átváltást!',
        show: jegyzet('Hány nap április 1-től október 31-ig? Hány óra ez? (Becslés: kb. 2000 óra az 5000-ből, 40% körül.)') },
      { say: 'Ezzel a normálalak és a kerekítés a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a normálalak és a kerekítés! 💪') },
    ] },
  ],
};
