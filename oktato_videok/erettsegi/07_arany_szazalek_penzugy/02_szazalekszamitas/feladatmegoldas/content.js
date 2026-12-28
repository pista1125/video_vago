// Érettségi · 7. Arány, százalék, pénzügyek · 7.2 Százalékszámítás · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok (9 feladat, 27 pont): 2026. okt. 1., 2021. máj. 7., 2024. máj. 9., 2021. okt. 4., 2023. okt. 17. b),
// 2020. okt. 7., 2026. máj. 17. b), 2023. máj. 16. a), 2021. okt. 17. a); a pontozás a javítási-értékelési útmutatókból. A házi kihívás saját feladat.
// A tananyagvideó példáit nem ismétli. Visszatérő elem: a szorzó-doboz (ugyanaz, mint a tananyagban).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. (A hosszabb feladatok két diára bontva: kártya + ötlet, majd a megoldás.)
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
// egy feladat két diára: az első k lépés (kártya + ötlet) az első dián, a többi (megoldás) a másodikon
const BONT = (s, k, cim2) => [{ kicker: s.kicker, title: s.title, steps: s.steps.slice(0, k) }, { kicker: s.kicker, title: cim2, steps: s.steps.slice(k) }];

// ---- Szorzó-doboz (a 7.2 mindhárom videójában ugyanez) ----
//   szorzo(['régi', 'új'], ['1,2'], o): dobozok balról jobbra, köztük nyíl a szorzóval. Kulcsok: b0 (látszik), n1, b1, n2, b2 … (rejtve),
//   vissza (rejtve, csak két doboznál és o.vissza esetén: a visszaút, osztás a szorzóval). o.cim: feliratok a dobozok alatt; o.latszik: minden látszik (a visszaút is).
const szorzo = (ert, qk, o = {}) => {
  const BW = o.bw || 300, NY = 250, n = ert.length, W = n * BW + (n - 1) * NY + 20, h = o.vissza ? 300 : 195;
  const X = (i) => 10 + i * (BW + NY), AMB = A.TON.amber, RED = A.TON.red;
  const cim = o.cim || (n === 2 ? ['régi érték', 'új érték'] : []);
  const szin = (i) => (i === 0 ? [A.TON.blue, '#eaf0ff'] : i === n - 1 ? [A.TON.green, '#e6f7ef'] : [A.TON.purple, '#f1ebff']);
  let b = '';
  ert.forEach((s, i) => {
    const x = X(i), [c, f] = szin(i);
    const doboz = `<rect x="${x}" y="30" width="${BW}" height="110" rx="24" fill="${f}" stroke="${c}" stroke-width="6"/>` + A.tx(x + BW / 2, 87, s, o.m || 50)
      + (cim[i] ? A.tx(x + BW / 2, 174, cim[i], 36, { c: '#5a6788' }) : '');
    if (i === 0) { b += A.resz('b0', doboz); return; }
    const x0 = X(i - 1) + BW + 12, x1 = x - 12, kx = (x0 + x1) / 2;
    b += A.resz('n' + i, A.huz(`M${x0} 85H${x1}`, AMB, 7) + A.huz(`M${x1 - 26} 66L${x1} 85L${x1 - 26} 104`, AMB, 7)
      + `<rect x="${kx - 98}" y="52" width="196" height="66" rx="33" fill="#fff4d9" stroke="${AMB}" stroke-width="5"/>` + A.tx(kx, 85, '× ' + qk[i - 1], 44, { c: AMB }), !o.latszik);
    b += A.resz('b' + i, doboz, !o.latszik);
  });
  if (o.vissza && n === 2) {
    const x0 = X(0) + BW + 12, x1 = X(1) - 12, kx = (x0 + x1) / 2;
    b += A.resz('vissza', A.huz(`M${x1} 245H${x0}`, RED, 7) + A.huz(`M${x0 + 26} 226L${x0} 245L${x0 + 26} 264`, RED, 7)
      + `<rect x="${kx - 98}" y="212" width="196" height="66" rx="33" fill="#fde8eb" stroke="${RED}" stroke-width="5"/>` + A.tx(kx, 245, ': ' + qk[0], 44, { c: RED }), !o.latszik);
  }
  return A.svg(W, h, b, o.sz || Math.min(1000, Math.round(W * 0.76)));
};
const SZD = (id, ert, qk, o = {}) => telj(A.abra(id, szorzo(ert, qk, o), 'szorzó-doboz: ' + ert.join(' → ')));

module.exports = {
  id: 'erettsegi_7_2_szazalekszamitas_feladatmegoldas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Százalékszámítás – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted a százalékszámítást és a szorzót. Most kilenc igazi érettségi feladaton gyakorolunk, ez 27 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy boltban minden termék ára 10 százalékkal nőtt, a bolt bevétele mégis 1 százalékkal csökkent. Hogyan lehetséges ez? A választ a hetedik feladat után kapod meg.',
      show: [{ t: 'emoji', e: '🛒', at: 0.15 }, { t: 'iras', text: 'ár: +10%,  bevétel: −1%  ?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz árengedmény, levonás, visszaszámolás az eredeti értékre, százalékos csökkenés egy táblázatból, és a végén egy sorozatos feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Árengedmény, levonás', szo: 'árengedmény' }, { html: 'Visszaszámolás', szo: 'visszaszámolás' },
        { html: 'Csökkenés táblázatból', szo: 'táblázatból' }, { html: 'Sorozatos feladat', szo: 'sorozatos' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.2', title: 'Százalékszámítás – érettségi feladatok', steps: [] },
    ...BONT({ kicker: '1. feladat', title: 'Leárazás', steps: [
      KARTYA('Az első feladat 2026 októberéből való. Egy 35 ezer forintos cipőt leáraznak 30 százalékkal. Mennyibe kerül a cipő a leárazás után?', 1, 1, '2026. október · I. rész, 1. feladat', 2,
        'Egy <b>35 000 Ft</b>-os cipőt leáraznak <b>30%</b>-kal. Mennyibe kerül a cipő a leárazás után?'),
      { say: '30 százalékos leárazás után az ár 70 százaléka marad. A szorzó 0,7.', show: sor('blue', '1', '−30%   ⟶   100% − 30% = 70%   ⟶   szorzó: 0,7') },
      { say: '35 ezerszer 0,7, az 24 500 forint.', show: [SZD('d', ['35 000 Ft', '24 500 Ft'], ['0,7'], { latszik: true }), sor('green', '2', '35 000 · 0,7 = 24 500 Ft')] },
      { say: 'Ellenőrzés: a kedvezmény 10 500 forint, ami a 35 ezernek valóban a 30 százaléka.', show: ELL('35 000 − 24 500 = 10 500,   és 35 000 · 0,3 = 10 500 ✓') },
      { say: 'A cipő a leárazás után 24 500 forint. Ez 2 pont.', show: [valasz('<b>24 500 Ft</b>'), pontok('(35 000 · 0,7 =) 24 500 Ft: 2 pont')] },
    ] }, 2, '1. megoldás: egyetlen szorzás'),
    ...BONT({ kicker: '2. feladat', title: 'Levonás a befizetésből', steps: [
      KARTYA('A második 2021 májusából. Egy egészségpénztári befizetésből először levonnak 6 százalék működési költséget, a maradékot jóváírják. Hány forintot írnak jóvá 150 ezer forint befizetésekor?', 2, 1, '2021. május · I. rész, 7. feladat', 2,
        'Ha egy egészségpénztári számlára befizetünk egy összeget, akkor abból először levonnak <b>6%</b> működési költséget, és a fennmaradó összeget írják jóvá a számlán.\nHány forintot írnak jóvá a számlán <b>150 000 Ft</b> befizetése esetén?'),
      { say: 'Itt nincs árengedmény, de a gondolat ugyanaz: 6 százalék levonás után 94 százalék marad. A szorzó 0,94.', show: sor('blue', '1', '−6%   ⟶   szorzó: 0,94') },
      { say: '150 ezerszer 0,94, az 141 ezer forint.', show: sor('green', '2', '150 000 · 0,94 = 141 000 Ft') },
      { say: 'Ellenőrzés: a levonás 9000 forint, a 150 ezer 6 százaléka.', show: ELL('150 000 · 0,06 = 9000,   150 000 − 9000 = 141 000 ✓') },
      { say: '141 ezer forintot írnak jóvá. Ez 2 pont.', show: [valasz('<b>141 000 Ft</b>'), pontok('(150 000 · 0,94 =) 141 000 Ft: 2 pont')] },
    ] }, 2, '2. megoldás: 94 százalék marad'),
    ...BONT({ kicker: '3. feladat', title: 'Ha a rész ismert', steps: [
      KARTYA('A harmadik 2024 májusából. A polgármester-választáson a győztes jelöltre a résztvevők 55 százaléka szavazott, így 10 593 szavazatot kapott. Hányan vettek részt a szavazáson?', 3, 1, '2024. május · I. rész, 9. feladat', 2,
        'Egy városban a polgármester-választáson a győztes jelöltre a szavazáson résztvevők <b>55%</b>-a szavazott, így <b>10 593</b> szavazatot kapott. Hányan vettek részt ebben a városban a szavazáson?'),
      { say: 'Minek az 55 százaléka a 10 593? A résztvevőké. Tehát a résztvevők száma az alap, és ezt keressük. A 10 593 a százalékérték.', show: sor('blue', '1', 'alap: a résztvevők száma (?)      É = 10 593,   p = 55') },
      { say: 'Az alapot jelölje A. Ennek az 55 százaléka 10 593: A-szor 0,55 egyenlő 10 593. Mindkét oldalt elosztjuk 0,55-tel: A egyenlő 19 260.', show: [lev('A · 0,55', '10 593', ': 0,55'), lev('A', '<b>19 260</b>')] },
      { say: 'Ellenőrzés: 19 260-nak az 55 százaléka valóban 10 593.', show: ELL('19 260 · 0,55 = 10 593 ✓') },
      { say: '19 260-an vettek részt a szavazáson. Ez 2 pont.', show: [valasz('<b>19 260</b> fő vett részt a szavazáson'), pontok('(10 593 : 0,55 =) 19 260: 2 pont')] },
      { say: 'Ha valaki 10 593-at szoroz 0,55-tel, 5826 jön ki: ez kevesebb, mint a győztes szavazatainak száma. Ez nem lehet!', show: jegyzet('10 593 · 0,55 ≈ 5826? Kevesebb, mint a győztes szavazatai: biztosan rossz!') },
    ] }, 2, '3. megoldás: az alap kiszámítása'),
    ...BONT({ kicker: '4. feladat', title: 'Ár a csökkentés előtt', steps: [
      KARTYA('A negyedik 2021 októberéből. Egy pulóver árát 15 százalékkal csökkentették, így most 10 200 forintba kerül. Hány forint volt az ára a csökkentés előtt?', 4, 1, '2021. október · I. rész, 4. feladat', 2,
        'Egy pulóver árát <b>15%</b>-kal csökkentették, így most <b>10 200 Ft</b>-ba kerül.\nHány Ft volt a pulóver ára az árcsökkentés előtt?'),
      { say: 'Az eredeti ár az alap, legyen ez x. Ezt szorozták 0,85-tel, és lett 10 200: x-szer 0,85 egyenlő 10 200.', show: [sor('blue', '•', 'x:   az eredeti ár'), lev('x · 0,85', '10 200', ': 0,85')] },
      { say: 'Visszafelé osztunk a szorzóval. 10 200 osztva 0,85-tel: x egyenlő 12 ezer forint.', show: [lev('x · 0,85', '10 200', ': 0,85'), lev('x', '<b>12 000</b>', 'Ft'), SZD('v', ['12 000 Ft', '10 200 Ft'], ['0,85'], { vissza: true, latszik: true, cim: ['eredeti ár', 'csökkentett ár'] })] },
      { say: 'Ellenőrzés: 12 ezernek a 85 százaléka 10 200.', show: ELL('12 000 · 0,85 = 10 200 ✓') },
      { say: 'A pulóver 12 ezer forint volt. Ez 2 pont.', show: [valasz('<b>12 000 Ft</b>'), pontok('(10 200 : 0,85 =) 12 000 Ft: 2 pont')] },
      { say: 'A tipikus hiba: 10 200-hoz hozzáadni 15 százalékot. Az 11 730, és a visszaszorzás azonnal lebuktatja: 11 730-szor 0,85 csak 9970,5.', show: sor('red', '✗', '10 200 · 1,15 = 11 730?   Ellenőrzés: 11 730 · 0,85 = 9970,5 ≠ 10 200 ✗') },
    ] }, 2, '4. megoldás: osztás a szorzóval'),
    ...BONT({ kicker: '5. feladat', title: 'Kedvezményes vonatjegy', steps: [
      KARTYA('Az ötödik feladat 2023 októberéből való, egy hosszabb feladat b) része. Ha jegykiadó automatából vesszük a vonatjegyet, 5 százalék kedvezményt kapunk. Mennyi annak a jegynek a kedvezmény nélküli ára, amelyért automatából 3040 forintot fizettünk?', 5, 2, '2023. október · II. rész, 17. b)', 2,
        'Ha jegykiadó automatából vásároljuk meg a vonatjegyünket, akkor a jegy árából <b>5%</b> kedvezményt kapunk.\nb) Hány Ft annak a vonatjegynek a kedvezmény nélküli ára, melyért (jegykiadó automatából vásárolva) <b>3040 Ft</b>-ot fizettünk?'),
      { say: 'Ez megint visszaszámolás. A kedvezmény nélküli ár az alap, legyen ez x. 5 százalék kedvezmény után a 95 százalékát fizetjük: x-szer 0,95 egyenlő 3040.', show: [sor('blue', '•', 'x:   a kedvezmény nélküli ár'), lev('x · 0,95', '3040', ': 0,95')] },
      { say: 'Osztunk 0,95-tel: x egyenlő 3200 forint.', show: [lev('x · 0,95', '3040', ': 0,95'), lev('x', '<b>3200</b>', 'Ft'), SZD('j', ['3200 Ft', '3040 Ft'], ['0,95'], { vissza: true, latszik: true, cim: ['teljes ár', 'automatából'] })] },
      { say: 'Ellenőrzés: 3200 forint 5 százaléka 160 forint, és 3200 mínusz 160 valóban 3040.', show: ELL('3200 · 0,05 = 160,   3200 − 160 = 3040 ✓') },
      { say: 'A jegy kedvezmény nélküli ára 3200 forint. Ez 2 pont. A feladat c) és d) részét a 6.1 és a 6.2 videóban oldottuk meg.', show: [valasz('<b>3200 Ft</b>'), pontok('3040 : 0,95: 1 pont + 3200 Ft: 1 pont')] },
    ] }, 2, '5. megoldás: osztás a szorzóval'),
    ...BONT({ kicker: '6. feladat', title: 'Mennyi kedvezmény kell a visszaálláshoz?', steps: [
      KARTYA('A hatodik 2020 októberéből. Egy 15 ezer forintos termék árát október végén 25 százalékkal felemelték. Hány százalékos kedvezménnyel adják a november végi leárazáskor, ha ekkor újra 15 ezer forintért hirdetik? Részletezd a megoldást!', 6, 2, '2020. október · I. rész, 7. feladat', 3,
        'Egy <b>15 000 Ft</b>-os termék árát a kereskedő október végén <b>25%</b>-kal felemelte.\nHány százalékos „kedvezménnyel” adja a terméket a november végi leárazáskor, ha ekkor újra <b>15 000 Ft</b>-os áron hirdeti?\nMegoldását részletezze!'),
      { say: 'Először az emelés: 15 ezerszer 1,25, az 18 750 forint.', show: sor('blue', '1', '15 000 · 1,25 = 18 750 Ft') },
      { say: 'A kedvezményt már a megemelt árból adják! Tehát most a 18 750 az alap. Mi a szorzó? 18 750-szer q egyenlő 15 ezer. Osztunk 18 750-nel: q egyenlő 0,8, vagyis 80 százalék.', show: [SZD('k', ['15 000 Ft', '18 750 Ft', '15 000 Ft'], ['1,25', '0,8'], { bw: 260, latszik: true, cim: ['eredeti', 'október vége', 'november vége'] }), lev('18 750 · q', '15 000', ': 18 750'), lev('q', '0,8 = 80%')] },
      { say: 'Ha 80 százalékot fizetünk, a kedvezmény 20 százalékos. Nem 25!', show: sor('green', '2', '100% − 80% = <b>20%</b> kedvezmény') },
      { say: 'Ellenőrzés: 18 750-szer 0,8 valóban 15 ezer.', show: ELL('18 750 · 0,8 = 15 000 ✓      (szorzók: 1,25 · 0,8 = 1)') },
      { say: 'A kedvezmény 20 százalékos. Ez 3 pont: a megemelt ár, a 80 százalék és a válasz 1-1 pont.', show: [valasz('<b>20%</b>-os kedvezménnyel'), pontok('18 750 Ft: 1 pont + 15 000 : 18 750 = 0,8: 1 pont + 20%: 1 pont')] },
    ] }, 2, '6. megoldás: az új alap'),
    ...BONT({ kicker: '7. feladat', title: 'Csökkenés táblázatból', steps: [
      KARTYA('A hetedik feladat 2026 májusából való. A táblázat a nagypályás, felnőtt férfi futballcsapatok számát mutatja 2000 és 2025 között. A 2000-es adathoz viszonyítva hány százalékkal csökkent a csapatok száma 2025-re?', 7, 2, '2026. május · II. rész, 17. b)', 2,
        'A táblázat a nagypályás országos bajnokságokban szereplő felnőtt korosztályú férfi futballcsapatok számát mutatja.\n<b>2000: 2272</b>   2005: 2135   2010: 2009   2015: 1960   2020: 1774   <b>2025: 1554</b>\nb) A 2000-es adathoz viszonyítva hány százalékkal csökkent a csapatok száma 2025-re?'),
      { say: '„A 2000-es adathoz viszonyítva”: a szöveg megmondja, mi az alap. A 2272 a 100 százalék. A többi adatra nincs is szükség.', show: sor('blue', '1', 'alap: a 2000-es adat, 2272      (a közbülső évek nem kellenek)') },
      { say: 'Mi a szorzó? 2272-szer q egyenlő 1554. Osztunk 2272-vel: q kb. 0,684.', show: [lev('2272 · q', '1554', ': 2272'), lev('q', '0,684', null, { jel: '≈' })] },
      { say: 'A szorzóból vonjunk ki egyet: 0,684 mínusz 1, az mínusz 0,316. Ez kb. 31,6 százalékos csökkenés.', show: sor('green', '2', '0,684 − 1 = −0,316   ⟶   kb. <b>31,6%</b>-os csökkenés') },
      { say: 'Ellenőrzés: 2272-nek a 68,4 százaléka kb. 1554.', show: ELL('2272 · 0,684 ≈ 1554 ✓') },
      { say: 'A csapatok száma kb. 31,6 százalékkal csökkent. Ez 2 pont.', show: [valasz('kb. <b>31,6%</b>-kal csökkent'), pontok('1554 : 2272 ≈ 0,684: 1 pont + kb. 31,6%: 1 pont')] },
      { say: 'Ha valaki a különbséget az 1554-gyel osztja, 46 százalék jön ki. Az rossz: a 2000-es adathoz kell viszonyítani!', show: jegyzet('718 : 1554 ≈ 46%? Rossz alap: a 2000-es adathoz viszonyítunk!') },
    ] }, 2, '7. megoldás: a szorzó leolvasása'),
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Az árak 10 százalékkal nőttek, a bevétel mégis 1 százalékkal csökkent. Hogyan?', show: sor('blue', '❓', 'ár: +10%      bevétel: −1%') },
      { say: 'A bevétel az ár szorozva az eladott mennyiséggel. Ha a drágulás miatt a vevők 10 százalékkal kevesebbet vásárolnak, a mennyiség szorzója 0,9.', show: sor('purple', '1', 'bevétel = ár · eladott mennyiség') },
      { say: 'A bevétel szorzója tehát 1,1-szer 0,9, az 0,99. Ez 1 százalékos csökkenés.', show: [SZD('f', ['bevétel', '0,99 · bevétel'], ['1,1 · 0,9'], { cim: ['régi', 'új'], latszik: true }), sor('green', '2', '1,1 · 0,9 = 0,99   ⟶   −1%')] },
      { say: 'Tehát elég, ha a vásárolt mennyiség 10 százalékkal csökken. Plusz 10 és mínusz 10 százalék nem nullázza ki egymást!', show: valasz('A vásárolt mennyiség <b>10%-kal csökkent</b>: 1,1 · 0,9 = 0,99') },
    ] },
    ...BONT({ kicker: '8. feladat', title: 'Ki melyik feladatot választotta?', steps: [
      KARTYA('A nyolcadik 2023 májusából. A középszintű érettségin minden vizsgázó pontosan két feladatot választ a 16-os, 17-es és 18-as közül. Egy 24 fős csoportban a vizsgázók 75 százaléka választotta a 16-ost, 62,5 százaléka a 17-est. A vizsgázók hány százaléka választotta a 18-ast?', 8, 2, '2023. május · II. rész, 16. a)', 4,
        'A középszintű matematika érettségi vizsgán minden vizsgázó <b>pontosan két</b> feladatot választ a 16–17–18. feladatok közül. Az egyik <b>24 fős</b> érettségiző csoportban a vizsgázók <b>75%</b>-a választotta a 16-os, <b>62,5%</b>-a pedig a 17-es feladatot.\na) A csoportban a vizsgázók hány százaléka választotta a 18-as feladatot?'),
      { say: 'Az ötlet: mindenki pontosan két feladatot választott. Ha összeadjuk a három százalékot, minden vizsgázót kétszer számolunk. Az összegnek tehát 200 százaléknak kell lennie.', show: [sor('blue', '💡', 'mindenki 2 feladatot választ   ⟶   az összeg <b>200%</b>'), lev('75% + 62,5% + x', '200%')] },
      { say: 'Összeadjuk az ismert részeket: 137,5 százalék plusz x egyenlő 200 százalék. Kivonunk 137,5-öt: x egyenlő 62,5 százalék.', show: [lev('137,5% + x', '200%', '− 137,5%'), lev('x', '<b>62,5%</b>')] },
      { say: 'Másképp: a 16-ost a vizsgázók 25 százaléka nem választotta, a 17-est 37,5 százaléka. Aki nem a 16-ost hagyta ki, az a 18-at hagyta ki: ez 100 mínusz 25 mínusz 37,5, vagyis 37,5 százalék. A 18-ast tehát 62,5 százalék választotta.',
        show: sor('purple', '2', 'kihagyta: a 16-ost 25%, a 17-est 37,5%, a 18-ast 100 − 25 − 37,5 = 37,5%   ⟶   választotta: 62,5%') },
      { say: 'Ellenőrzés fejben: a 24 fő 75 százaléka 18 fő, 62,5 százaléka 15 fő, és 18 plusz 15 plusz 15, az 48, vagyis éppen 2-szer 24.', show: ELL('18 + 15 + 15 = 48 = 2 · 24 ✓') },
      { say: 'A 18-as feladatot a vizsgázók 62,5 százaléka választotta. Ez 4 pont; az útmutató mindkét gondolatmenetet elfogadja.', show: [valasz('a vizsgázók <b>62,5%</b>-a'), pontok('4 pont; a „kihagyók” és a „200%” gondolatmenet is teljes értékű')] },
    ] }, 2, '8. megoldás: kétszer számolunk mindenkit'),
    { kicker: '9. feladat', title: 'Százalék egy sorozatban', steps: [
      KARTYA('Az utolsó, a legnehezebb, 2021 októberéből. Egy számtani sorozat második tagja 24, ötödik tagja 81. Hány százalékkal nagyobb a sorozat első 16 tagjának összege a sorozat 106. tagjánál?', 9, 3, '2021. október · II. rész, 17. a)', 8,
        'Egy számtani sorozat második tagja <b>24</b>, ötödik tagja <b>81</b>.\nHány százalékkal nagyobb a sorozat első 16 tagjának összege a sorozat 106. tagjánál?'),
    ] },
    { kicker: '9. feladat', title: '9. megoldás: a sorozat', steps: [
      { say: 'Ez sorozatos feladat, de a végén százalék a kérdés. A sorozatokról a 9. témakörben lesz részletesen szó; itt csak a két alapképletet használjuk. A második és az ötödik tag között háromszor lépünk d-t: 81 egyenlő 24 plusz 3d.', show: [lev('a<sub>5</sub>', 'a<sub>2</sub> + 3d', 'behelyettesítés'), lev('81', '24 + 3d', '− 24')] },
      { say: 'Kivonunk 24-et: 57 egyenlő 3d. Osztunk 3-mal: d egyenlő 19. Az első tag: 24 mínusz 19, az 5.', show: [lev('57', '3d', ': 3'), lev('19', 'd'), sor('blue', '1', 'a<sub>1</sub> = a<sub>2</sub> − d = 24 − 19 = 5')] },
      { say: 'Az első 16 tag összege: 2-szer 5 plusz 15-ször 19, osztva 2-vel, szorozva 16-tal. A számláló 295, az összeg 2360.', show: [lev('S<sub>16</sub>', `${T('2 · 5 + 15 · 19', '2')} · 16`), lev('S<sub>16</sub>', `${T('295', '2')} · 16`), lev('S<sub>16</sub>', '2360')] },
      { say: 'A 106. tag: 5 plusz 105-ször 19, az 2000.', show: sor('purple', '2', 'a<sub>106</sub> = a<sub>1</sub> + 105d = 5 + 105 · 19 = 2000') },
    ] },
    { kicker: '9. feladat', title: '9. megoldás: a százalék', steps: [
      { say: 'Most jön a százalék. „Nagyobb a 106. tagnál”: a 106. tag az alap, a 2000.', show: sor('blue', '1', 'alap: a<sub>106</sub> = 2000   („a 106. tagjánál”)') },
      { say: '2360 osztva 2000-rel, az 1,18. A szorzóból vonjunk ki egyet: 0,18, vagyis 18 százalék.', show: [SZD('s', ['2000', '2360'], ['1,18'], { cim: ['a₁₀₆', 'S₁₆'], latszik: true }), sor('green', '2', `${T('2360', '2000')} = 1,18   ⟶   <b>18%</b>-kal nagyobb`)] },
      { say: 'Ellenőrzés: 2000-szer 1,18 valóban 2360.', show: ELL('2000 · 1,18 = 2360 ✓') },
      { say: 'Az első 16 tag összege 18 százalékkal nagyobb a 106. tagnál. Ez 8 pont.', show: [valasz('<b>18%</b>-kal nagyobb'), telj(pontok('d = 19: 2 pont + a₁ = 5: 1 pont + S₁₆ = 2360: 2 pont + a₁₀₆ = 2000: 1 pont + 2360 : 2000 = 1,18: 1 pont + 18%: 1 pont'))] },
      { say: 'A csapda: ha a 2360-nal osztasz, 15,3 százalék jön ki. Az a válasz arra lenne, hogy a 106. tag hány százalékkal kisebb az összegnél.', show: jegyzet('360 : 2360 ≈ 15,3%? Az a „hány %-kal kisebb” kérdésre lenne válasz!') },
    ] },
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az első kérdés mindig: mi az alap? Minek a része, mihez viszonyítunk?', show: sor('blue', '1', 'alap: „minek a …-a?”, „mihez viszonyítva?”, „-nál, -nél”') },
      { say: 'Visszafelé mindig oszd el a szorzóval, és szorozz vissza ellenőrzésképpen.', show: sor('purple', '2', 'eredeti = új : szorzó      ellenőrzés: visszaszorzás') },
      { say: 'Egymás utáni változásnál a második mindig az új értékre vonatkozik.', show: sor('green', '3', '+25%, majd vissza: csak −20% kell') },
      { say: 'Pénznél kerekíts forintra, százaléknál általában egy tizedesre, de csak a végén!', show: sor('amber', '4', 'kerekítés csak a végén: Ft-ra, illetve egy tizedesre') },
      { say: 'További gyakorlásra ajánlom ezeket a hivatalos feladatokat: 2023 május 1., 2022 október 16. a), 2022 május 14. a), 2023 május 14. c), 2024 október 17. a) és 2026 október 18. a).',
        show: jegyzet('További gyakorlásra: 2023. máj. 1. · 2022. okt. 16. a) · 2022. máj. 14. a) · 2023. máj. 14. c) · 2024. okt. 17. a) · 2026. okt. 18. a)') },
    ] },
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: kilenc érettségi feladat, 27 pont! Jöjjön a házi kihívás: egy farmer árát 20 százalékkal csökkentették, majd az új árat 10 százalékkal megemelték, így 13 200 forint lett. Mennyi volt az eredeti ár, és összesen hány százalékkal változott?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Egy farmer árát <b>20%</b>-kal csökkentették, majd az új árat <b>10%</b>-kal megemelték, így <b>13 200 Ft</b> lett.\nMennyi volt az eredeti ár? Összesen hány százalékkal változott az ár?' } },
      { say: 'Segítség: írd fel a szorzók láncát, és utána egyetlen osztással visszajutsz az elejére.', show: jegyzet('Tipp: eredeti · 0,8 · 1,1 = 13 200') },
      { say: 'Ezzel a százalékszámítás a zsebedben van. Szia!', show: eredmeny('Megvan a százalékszámítás! 💪') },
    ] },
  ],
};
