// Érettségi · 7. Arány, százalék, pénzügyek · 7.3 Kamatos kamat, exponenciális növekedés és csökkenés · FELADATMEGOLDÁS (középszint)
// Négy hivatalos (OH) érettségi feladat (2022. máj. 16. a), b), 2023. okt. 16. d), 2023. máj. 15. c), 2026. máj. 17. c); 21 pont,
// a pontozás a javítási-értékelési útmutatóból), négy saját, érettségi szintű gyakorló feladat (pont nélkül) és a házi kihívás (gyakorló).
// Nem ismétli a tananyagvideó példáit és a 4.3, 6.6 videók feladatait (2022. máj. 16. c), 2023. máj. 15. a), b), 2024. okt. 13.,
// 2025. máj. 18., 2021. máj. 15. a), 2020. máj. 17. c), 2020. okt. 15. c)). Párja: ../tananyag. Ábra: ../abrak73.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22 (a hosszú feladatdiák kettébontva, lásd a fájl végén).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, fej, tabla, SZUNET, lev, indok } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const K = require('../abrak73');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const O3 = '1fr 1.4fr 1.4fr';

// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });
// 50 000 Ft, ismeretlen q, 3 év → 59 046 Ft
const IDO = K.idovonal({ ertekek: ['50 000', '?', '?', '59 046'], cimkek: ['betét', '1. év', '2. év', '3. év'], szorzo: '× q', tone: 'purple' });

const LECKE = {
  id: 'erettsegi_7_3_kamatos_kamat_feladatmegoldas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Kamatos kamat – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad a kamatos kamatot. Most négy igazi érettségi feladaton gyakorolunk, ez 21 pont, és lesz négy gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A nagyszüleid 50 éve betettek a bankba 10 ezer forintot évi 8 százalékra. Tippelj: hányszorosára nőtt azóta? Ötszörösére, mert 50-szer 8 az 400 százalék?',
      show: [{ t: 'iras', text: '10 000 Ft, évi 8%, 50 év', at: 0.2 }, { t: 'iras', text: '5-szörös? 🤔', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A harmadik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz értékcsökkenés, kamatláb, népesség, mikor éri el, felezési idő, és egyszerű kontra kamatos kamat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Érték n év múlva', szo: 'értékcsökkenés' }, { html: 'Kamatláb visszaszámolása', szo: 'kamatláb' },
        { html: 'Mikor éri el?', szo: 'mikor' }, { html: 'Felezési idő', szo: 'felezési' }] } },
    { say: 'Számológépet, papírt elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.3', title: 'Kamatos kamat – érettségi feladatok', steps: [] },
    // 2–3
    { kicker: '1. feladat', title: 'Az autó értéke: két modell', steps: [
      KARTYA('Az első feladat 2022 májusából való, 7 pontért. Ennek a c) részét a 4.3-as videóban házi kihívásként kaptad. Egy 6 millió forintos új autó értékét két modellel becsüljük. a) A lineáris modell szerint 5 év alatt a felére csökken: hány forinttal csökken havonta? b) Az exponenciális modell szerint havonta 1 százalékkal csökken: mennyit ér két év múlva, és ez hány százalékos csökkenés?', 1, 1, '2022. május · II. rész, 16. a), b)', 7,
        'Az új autók értéke a megvásárlás pillanatától kezdve csökken. A csökkenés mértékét különböző modellekkel lehet becsülni. A <b>lineáris</b> becslési módszer szerint az autó minden hónapban ugyanannyi forintot veszít az értékéből.\na) Egy újonnan <b>6 millió forintba</b> kerülő autó értéke a lineáris becslési módszer szerint <b>5 év alatt csökken a felére</b>. Hány forinttal csökken az autó értéke egy hónap alatt?\nAz <b>exponenciális</b> modell szerint az új autó értéke <b>havonta 1%-kal</b> csökken.\nb) Hány forintra csökken a 6 millió forintba kerülő új autó értéke <b>két év alatt</b> az exponenciális modell szerint, és ez hány százalékos csökkenést jelent az új kori értékéhez képest?'),
      { say: 'Az a) rész: 5 év alatt a felére, vagyis 3 millió forinttal csökken az értéke.', show: sor('blue', 'a', '6 000 000 : 2 = 3 000 000   ⟶   5 év alatt <b>3 000 000 Ft</b>-tal csökken') },
      { say: '5 év az 60 hónap. Lineáris modellben minden hónapban ugyanannyi: 3 millió osztva 60-nal, az 50 ezer forint.', show: sor('blue', '', '5 év = 60 hónap      3 000 000 : 60 = <b>50 000 Ft</b>') },
      { say: 'Ellenőrzés: 60 hónap alatt 60-szor 50 ezer, az 3 millió. Stimmel.', show: ELL('60 · 50 000 = 3 000 000 ✓') },
      { say: 'Havonta 50 ezer forinttal csökken. Ez 3 pont: a 3 millió 1, a 60 hónap 1, az 50 ezer 1 pont.', show: [valasz('a) Havonta <b>50 000 Ft</b>-tal.'), pontok('3 000 000 Ft: 1 + 60 hónap: 1 + 50 000 Ft: 1')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: az exponenciális modell', steps: [
      { say: 'Figyelj: havonta csökken, és két évet kérdeznek! Két év az 24 hónap, a szorzó 0,99.', show: sor('blue', '1', 'havonta −1%   ⟶   q = 0,99;      2 év = <b>24 hónap</b>') },
      { say: '6 millió szorozva 0,99 a huszonnegyediken, kb. 4 714 069 forint.', show: sor('purple', '2', `6 000 000 · ${H('0,99', 24)} ≈ 4 714 069 Ft`) },
      { say: 'Hány százaléka ez az eredetinek? Elosztjuk 6 millióval: kb. 0,786, vagyis 78,6 százalék. Tehát kb. 21,4 százalékkal csökkent.', show: sor('purple', '3', `${T('4 714 069', '6 000 000')} ≈ 0,786 = 78,6%   ⟶   csökkenés: 100% − 78,6% = 21,4%`) },
      { say: 'Ellenőrzés: 0,99 a huszonnegyediken is kb. 0,786. Az arány nem függ az ártól!', show: ELL(`${H('0,99', 24)} ≈ 0,786 ✓`) },
      { say: 'Az autó kb. 4 714 069 forintot ér, ez kb. 21,4 százalékos csökkenés.', show: valasz('≈ <b>4 714 069 Ft</b>, ez kb. <b>21,4%</b>-os csökkenés') },
      { say: 'Hasonlítsuk össze! A lineáris modell szerint két év után 6 millió mínusz 24-szer 50 ezer, az 4,8 millió forint. A két modell két év után még közel van egymáshoz.', show: sor('amber', '↔', 'lineáris: 6 000 000 − 24 · 50 000 = 4 800 000 Ft      exponenciális: ≈ 4 714 069 Ft') },
      { say: 'A pontozás: az érték 2 pont, a 78,6 százalék 1 pont, a 21,4 százalékos csökkenés 1 pont. Tipikus hiba: 2-t írni a kitevőbe a 24 helyett. A szorzó havi, ezért a kitevő is hónapokban kell.',
        show: [pontok('érték: 2 + 78,6%: 1 + 21,4%-os csökkenés: 1'), jegyzet(`Havi szorzó ⟶ a kitevő is hónap: ${H('0,99', 24)}, nem ${H('0,99', 2)}!`)] },
    ] },
    // 5–6
    { kicker: '2. feladat', title: 'Mennyit tegyek be most?', steps: [
      KARTYA('A második egy gyakorló feladat. Szeretnél 4 év múlva egymillió forintot felvenni a bankból. Mennyit kell most betenned, ha a bank évi 6 százalékos kamatos kamatot ad? A választ forintra kerekítve add meg!', 2, 1, GY, null,
        '4 év múlva <b>1 000 000 Ft</b>-ot szeretnél felvenni a bankból. Mennyit kell most betenned, ha a bank <b>évi 6%</b>-os kamatos kamatot fizet? Válaszodat egész forintra kerekítve add meg!'),
      { say: 'Most a kezdőérték az ismeretlen, legyen x. Felírjuk: x szorozva 1,06 a negyediken egyenlő egymillió.', show: lev(`x · ${H('1,06', 4)}`, '1 000 000', `: ${H('1,06', 4)}`) },
      { say: 'Mindkét oldalt elosztjuk 1,06 a negyedikennel: x egyenlő egymillió osztva 1,06 a negyedikennel, kb. 792 093,66.', show: [lev('x', T('1 000 000', H('1,06', 4))), lev('x', '792 093,66', null, { jel: '≈' })] },
      { say: 'És most a kerekítés! Ha 792 093 forintot teszel be, az 4 év múlva 999 999 forint lesz: kevés. Ezért itt felfelé kell kerekíteni: 792 094 forint.',
        show: [sor('red', '✗', `792 093 · ${H('1,06', 4)} ≈ 999 999 Ft   –   kevés!`), sor('green', '✓', `792 094 · ${H('1,06', 4)} ≈ 1 000 000 Ft   –   elég ✓`)] },
      { say: 'Tehát 792 094 forintot kell betenned.', show: valasz('<b>792 094 Ft</b>-ot kell betenni.') },
      { say: 'A kerekítésnél mindig a kérdés dönt: ha legalább annyinak kell lennie, akkor felfelé kerekítünk, még akkor is, ha a tizedes rész kicsi.', show: jegyzet('„Legalább” egymillió kell ⟶ felfelé kerekítünk, nem a szokásos szabály szerint!') },
    ] },
    // 7–8
    { vag: 2, kicker: '3. feladat', title: 'Mennyi volt a kamatláb?', steps: [
      KARTYA('A harmadik 2023 októberéből való, 5 pontért. 50 ezer forintot teszünk be évi p százalékos kamatos kamatra. Három év múlva a kamatokkal növelt összeg 59 046 forint. Számítsd ki p értékét!', 3, 2, '2023. október · II. rész, 16. d)', 5,
        'Egy bankban <b>50 000 Ft</b>-ot helyezünk el évi <b>p százalékos</b> kamatos kamatra. <b>Három év</b> elteltével a kamatokkal növelt összeg <b>59 046 Ft</b>.\nd) Számítsa ki p értékét!'),
      { say: 'Rajzoljuk fel az idővonalat! Az elején 50 ezer, a harmadik év végén 59 046. Minden év végén ugyanazzal a q-val szorzunk.',
        show: [telj(A.abra('t', IDO, 'idővonal: 50 000 Ft, három év, minden évben q-szoros, a végén 59 046 Ft')), cs('t', { mutat: ['n1+e1', 'n2+e2', 'n3+e3'] })] },
      { say: 'Az egyenlet: 50 ezer szorozva q a harmadikon egyenlő 59 046. Osztunk 50 ezerrel: q a köbön 1,18092.', show: [lev(`50 000 · ${H('q', 3)}`, '59 046', ': 50 000'), lev(H('q', 3), '1,18092', '<sup>3</sup>√')] },
      { say: 'Köbgyököt vonunk: q kb. 1,057. Ez évi 5,7 százalékos növekedés, tehát p kb. 5,7.', show: [lev('q', '1,057', '105,7%', { jel: '≈' }), lev('p', '5,7', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: 50 ezer szorozva 1,057 a köbön kb. 59 047. Stimmel.', show: ELL(`50 000 · ${H('1,057', 3)} ≈ 59 047 ≈ 59 046 ✓`) },
      { say: 'A kamatláb kb. 5,7 százalék.', show: valasz('p ≈ <b>5,7</b>') },
      { say: 'A pontozás: az egyenlet 2 pont, q a köbön 1 pont, q 1 pont, p 1 pont. Tipikus hiba: a 18,092 százalékot elosztani 3-mal. Az 6,03 lenne, de az rossz: köbgyököt kell vonni!',
        show: [pontok('egyenlet: 2 + q³ = 1,18092: 1 + q ≈ 1,057: 1 + p ≈ 5,7: 1'), jegyzet('18,092% : 3 ≈ 6,03 – rossz! Gyököt vonunk, nem osztunk.')] },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! 10 ezer forint, évi 8 százalék, 50 év. Hányszorosára nőtt?', show: sor('blue', '❓', '10 000 Ft, évi 8%, 50 év   ⟶   hányszorosára nőtt?') },
      { say: 'Az ötszörös egyszerű kamattal jönne ki: minden évben az eredeti 10 ezer 8 százaléka, 50 éven át, az 400 százalék. Plusz az eredeti, az ötszörös.', show: sor('red', '✗', 'egyszerű kamattal: 1 + 50 · 0,08 = 5   ⟶   csak 5-szörös') },
      { say: 'De kamatos kamatnál minden évben 1,08-dal szorzunk: 1,08 az ötvenediken kb. 46,9!', show: sor('green', '1', `kamatos kamattal: ${H('1,08', 50)} ≈ 46,9`) },
      { say: 'Tehát a 10 ezer forintból kb. 469 ezer forint lett. Közel 47-szeres, nem ötszörös!', show: valasz(`10 000 · ${H('1,08', 50)} ≈ <b>469 016 Ft</b>   –   kb. <b>47-szeres</b>!`) },
      { say: 'Ezért mondják, hogy a kamatos kamat a pénz legjobb barátja. Csak idő kell hozzá.', show: jegyzet('Hosszú távon az exponenciális növekedés mindent legyőz.') },
    ] },
    // 10–11
    { vag: 2, kicker: '4. feladat', title: 'A Föld népessége 2100-ban', steps: [
      KARTYA('A negyedik 2023 májusából való, 4 pontért. Ennek az a) és b) részét a 4.3-as videóban már megoldottuk. 2022 végén 8 milliárd ember élt a Földön. Az ENSZ szerint 2100 végére 10,35 milliárd lesz. Évente hány százalékkal kellene nőnie a népességnek?', 4, 2, '2023. május · II. rész, 15. c)', 4,
        'Az ENSZ felmérése szerint a Föld népessége <b>8 milliárd fő</b> volt <b>2022 végén</b>. […]\nAz ENSZ becslése szerint <b>2100 végére 10,35 milliárd fő</b> lesz a Föld népessége.\nc) 2022 végétől kezdve évente hány százalékkal kellene növekednie a népességnek ennek eléréséhez, ha minden évben ugyanannyi százalékkal nőne a népesség?'),
      { say: 'Először: hány év telik el? 2100 mínusz 2022, az 78 év.', show: sor('blue', '1', '2100 − 2022 = <b>78 év</b>') },
      { say: 'Ha q az éves szorzó: 8-szor q a hetvennyolcadikon egyenlő 10,35. Milliárdban számolhatunk, a mértékegység mindkét oldalon ugyanaz. Osztunk 8-cal: q a hetvennyolcadikon kb. 1,2938.', show: [lev(`8 · ${H('q', 78)}`, '10,35', ': 8'), lev(H('q', 78), '1,2938', '<sup>78</sup>√   (q > 0)', { jel: '≈' })] },
      { say: 'Hetvennyolcadik gyököt vonunk. Számológépen: 1,2938 az 1 per 78-adikon. q kb. 1,0033.', show: [lev('q', '<sup>78</sup>√1,2938', null, { jel: '≈' }), lev('q', '1,0033', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: 8 szorozva 1,0033 a hetvennyolcadikon kb. 10,34. A kerekítés miatt nem pontosan 10,35, de stimmel.', show: ELL(`8 · ${H('1,0033', 78)} ≈ 10,34 ≈ 10,35 ✓`) },
      { say: 'Évente kb. 0,33 százalékkal kellene nőnie.', show: valasz('Évente kb. <b>0,33%</b>-kal.') },
      { say: 'Pontozás: az egyenlet 1 pont, a q értéke 2 pont, a válasz 1 pont. Vigyázz a kerekítésre: ha q-t 1,003-ra kerekíted, 0,3 százalék jön ki, ami már pontatlan. Itt négy tizedesjegy kell!',
        show: [pontok('8 · q⁷⁸ = 10,35: 1 + q ≈ 1,0033: 2 + 0,33%: 1'), jegyzet('Kis szorzónál több tizedesjegy kell: 1,0033, nem 1,003!')] },
    ] },
    // 12–13
    { vag: 2, kicker: '5. feladat', title: 'Mikor lesz újra 1800 csapat?', steps: [
      KARTYA('Az ötödik 2026 májusából való, 5 pontért. 2025-ben 1554 felnőtt futballcsapat volt Magyarországon. Ha ezután évről évre 2 százalékkal nő a számuk, melyik évben éri el újra az 1800-at?', 5, 2, '2026. május · II. rész, 17. c)', 5,
        'A táblázat szerint 2025-ben <b>1554</b> nagypályás, felnőtt korosztályú férfi futballcsapat szerepelt az országos bajnokságokban. […]\nc) Azt feltételezve, hogy 2025-öt követően évről évre <b>2%-kal nő</b> majd a csapatok száma, melyik évben éri el a csapatok száma ismét az <b>1800</b>-at?'),
      { say: 'Egy év alatt 1,02-szeresére, n év alatt 1,02 az n-edikenszeresére változik a csapatok száma.', show: sor('blue', '1', `n év alatt:   1554 · ${H('1,02', 'n')}`) },
      { say: 'Az egyenlet: 1554-szer 1,02 az n-ediken egyenlő 1800. Osztunk 1554-gyel: 1,02 az n-ediken kb. 1,158.', show: [lev(`1554 · ${H('1,02', 'n')}`, '1800', ': 1554'), lev(H('1,02', 'n'), '1,158', 'mindkét oldal lg-ja', { jel: '≈' })] },
      { say: 'Mindkét oldal logaritmusát vesszük, a kitevő előre kerül: n-szer lg 1,02 egyenlő lg 1,158. Osztunk lg 1,02-dal: n kb. 7,41.', show: [lev('n · lg 1,02', 'lg 1,158', ': lg 1,02', { jel: '≈' }), lev('n', `${T('lg 1,158', 'lg 1,02')} ≈ 7,41`, null, { jel: '≈' })] },
      { say: 'Most jön a csapda! 7,41 év: ez nem egész év. 7 év után, 2032-ben még csak kb. 1785 csapat lenne, ez kevés. 8 év után, 2033-ban kb. 1821, ez már elég.',
        show: [sor('red', '7', `2032:   1554 · ${H('1,02', 7)} ≈ 1785   –   még kevés`), sor('green', '8', `2033:   1554 · ${H('1,02', 8)} ≈ 1821   –   már elérte ✓`)] },
      { say: 'Tehát 2033-ban éri el újra az 1800-at.', show: valasz('<b>2033</b>-ban.') },
      { say: 'Pontozás: a szorzó 1 pont, az egyenlet 1 pont, a hányados 1 pont, az n értéke 1 pont, az évszám 1 pont. A leggyakoribb hiba: 2032, mert valaki lefelé kerekít, vagy 7,41 évet hozzáad 2025-höz. A kérdés évszámot kér!',
        show: [pontok('1,02ⁿ: 1 + egyenlet: 1 + 1,158: 1 + n ≈ 7,41: 1 + 2033: 1'), jegyzet('2032? Lefelé kerekítettél: 7 év még kevés, a 8. évben éri el!')] },
    ] },
    // 14–15
    { vag: 1, kicker: '6. feladat', title: 'A gép értékcsökkenése', steps: [
      KARTYA('A hatodik egy gyakorló feladat. Egy gyártósor 12 millió forintba került, és az értéke évente 18 százalékkal csökken. Hány év múlva lesz az értéke először kevesebb 3 millió forintnál?', 6, 2, GY, null,
        'Egy gyártósor <b>12 millió Ft</b>-ba került, és az értéke évente <b>18%-kal</b> csökken. Hány év múlva lesz az értéke először <b>kevesebb 3 millió Ft</b>-nál?'),
      { say: 'A szorzó 0,82. Felírjuk az egyenlőtlenséget: 12 millió szorozva 0,82 az n-ediken kisebb, mint 3 millió. Osztunk 12 millióval: 0,82 az n-ediken kisebb, mint 0,25.', show: [EGY(`12 000 000 · ${H('0,82', 'n')}`, '3 000 000', '&lt;', ': 12 000 000'), EGY(H('0,82', 'n'), '0,25', '&lt;', 'mindkét oldal lg-ja')] },
      { say: 'Logaritmust veszünk, a kitevő előre kerül: n-szer lg 0,82 kisebb, mint lg 0,25. Az lg 0,82 negatív, ezért amikor osztunk vele, a reláció megfordul!', show: EGY('n · lg 0,82', 'lg 0,25', '&lt;', ': lg 0,82 &lt; 0,  <b>a jel megfordul</b>') },
      { say: 'n nagyobb, mint kb. 6,99. Ez nagyon közel van a 7-hez, ezért mindenképpen ellenőrizzük!', show: [EGY('n', `${T('lg 0,25', 'lg 0,82')} ≈ 6,99`, '&gt;'), sor('purple', '•', 'n &gt; 6,99   és   n egész   ⟶   n = 7')] },
      { say: '6 év múlva kb. 3 648 080 forint, ez még több. 7 év múlva kb. 2 991 426, ez már kevesebb 3 milliónál.', show: ELL('6 év: ≈ 3 648 080 Ft (még felette)      7 év: ≈ 2 991 426 Ft (már alatta) ✓') },
      { say: 'Tehát 7 év múlva lesz először 3 millió forintnál kevesebb az értéke.', show: valasz('<b>7 év</b> múlva.') },
      { say: 'Ha a reláció megfordítását elfelejted, n kisebb, mint 6,99 jönne ki, ami azt jelentené, hogy a gép az elején ér kevesebbet. Ez képtelenség: ilyenkor gyanakodj!', show: jegyzet('n &lt; 6,99 jött ki? Elfelejtetted megfordítani a relációt!') },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Gyógyszer a szervezetben', steps: [
      KARTYA('A hetedik egy háromrészes gyakorló feladat. Egy beteg 800 milligramm gyógyszert kap. A hatóanyag felezési ideje 5 óra. a) Mennyi marad 12 óra múlva? b) Hány óra múlva csökken 50 milligramm alá? c) Óránként hány százalékkal csökken?', 7, 3, GY, null,
        'Egy beteg <b>800 mg</b> gyógyszert kap. A hatóanyag mennyisége a szervezetben exponenciálisan csökken, a felezési ideje <b>5 óra</b>.\na) Mennyi hatóanyag marad a szervezetben 12 óra múlva? (Egy tizedesjegyre kerekíts!)\nb) Hány óra múlva csökken a hatóanyag mennyisége 50 mg alá?\nc) Óránként hány százalékkal csökken a hatóanyag mennyisége?'),
      { say: 'A képlet: a kitevő az eltelt idő osztva a felezési idővel. Az a) részben 12 osztva 5-tel, az 2,4.', show: sor('blue', 'a', `N(t) = 800 · ${H('0,5', 't / 5')}      N(12) = 800 · ${H('0,5', '2,4')} ≈ 151,6 mg`) },
      { say: 'Becslés: 10 óra múlva 200, 15 óra múlva 100 milligramm. A 151,6 közöttük van, jó.', show: ELL('10 óra: 200 mg,  15 óra: 100 mg   ⟶   151,6 közöttük ✓') },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: mikor csökken 50 mg alá?', steps: [
      { say: 'A b) részben: 800-szor 0,5 a t per 5-ödiken kisebb, mint 50. Osztunk 800-zal: 0,5 a t per 5-ödiken kisebb, mint egy tizenhatod.', show: [EGY(`800 · ${H('0,5', 't / 5')}`, '50', '&lt;', ': 800'), EGY(H('0,5', 't / 5'), T('1', '16'), '&lt;', `${T('1', '16')} = ${H('0,5', 4)}`)] },
      { say: 'Az egy tizenhatod a 0,5 negyedik hatványa. Így mindkét oldalon 0,5 az alap, elég a kitevőket összehasonlítani. De az alap kisebb egynél, ezért a reláció megfordul: t per 5 nagyobb, mint 4.', show: [EGY(H('0,5', 't / 5'), H('0,5', 4), '&lt;'), indok('Az alap 0 és 1 között van, ezért a kitevőknél a jel megfordul:'), EGY(T('t', '5'), '4', '&gt;', '· 5')] },
      { say: 'Szorzunk 5-tel: t nagyobb, mint 20.', show: EGY('t', '20', '&gt;', 'óra') },
      { say: 'Itt nem kellett logaritmus. Fejben is ellenőrizheted: 800, 400, 200, 100, 50, ez pontosan 4 felezés, vagyis 20 óra. 20 óra múlva pontosan 50 milligramm, utána kevesebb.',
        show: [ELL('800 ⟶ 400 ⟶ 200 ⟶ 100 ⟶ 50:   4 felezés = 20 óra ✓'), sor('purple', 'b', 'Pontosan 20 óra múlva 50 mg   ⟶   <b>20 óra után</b> csökken 50 mg alá.')] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: óránkénti csökkenés', steps: [
      { say: 'A c) részben az egy órára jutó szorzó kell. 5 óra alatt a felére csökken, tehát q az ötödiken 0,5. Ötödik gyököt vonunk: q kb. 0,8706.', show: [lev(H('q', 5), '0,5', '<sup>5</sup>√'), lev('q', '0,8706', null, { jel: '≈' })] },
      { say: 'Óránként a 87,06 százaléka marad meg, tehát kb. 12,9 százalékkal csökken.', show: sor('green', 'c', '100% − 87,06% ≈ <b>12,9%</b>') },
      { say: 'Ellenőrzés: 0,8706 az ötödiken kb. 0,5. Stimmel.', show: ELL(`${H('0,8706', 5)} ≈ 0,500 ✓`) },
      { say: 'Az eredmények: a) kb. 151,6 milligramm, b) 20 óra múlva, c) óránként kb. 12,9 százalékkal.', show: valasz('a) ≈ <b>151,6 mg</b>      b) <b>20 óra</b> után      c) ≈ <b>12,9%</b>-kal óránként') },
      { say: 'Tipikus hiba a c) részben: 50 százalék osztva 5-tel, az 10 százalék. Rossz: a felezés is szorzás, ezért gyököt kell vonni.', show: jegyzet('50% : 5 = 10% – rossz! <sup>5</sup>√0,5 ≈ 0,8706 ⟶ 12,9%.') },
    ] },
    // 19
    { kicker: '8. feladat', title: 'Egyszerű vagy kamatos?', steps: [
      KARTYA('Az utolsó is gyakorló feladat. Anna 500 ezer forintot köt le. Az A bank évi 7 százalékos egyszerű kamatot ad, a B bank évi 6 százalékos kamatos kamatot. a) Melyik ad többet 8 év alatt? b) Legalább hány évre kell lekötni, hogy a B bank legyen a jobb?', 8, 3, GY, null,
        'Anna <b>500 000 Ft</b>-ot köt le. Az <b>A bank</b> évi <b>7%</b>-os <b>egyszerű</b> kamatot fizet (a kamat nem kamatozik tovább), a <b>B bank</b> évi <b>6%</b>-os <b>kamatos</b> kamatot.\na) Melyik bankban lesz több pénze 8 év múlva, és mennyivel?\nb) Legalább hány évre kell lekötnie a pénzt, hogy a B bankban legyen több?'),
      { say: 'Az A bankban minden évben 35 ezer forint a kamat, mert 500 ezer 7 százaléka 35 ezer. 8 év alatt 280 ezer, összesen 780 ezer.', show: sor('blue', 'A', `500 000 · (1 + 8 · 0,07) = 500 000 · 1,56 = 780 000 Ft`) },
      { say: 'A B bankban 500 ezer szorozva 1,06 a nyolcadikon, kb. 796 924 forint.', show: sor('purple', 'B', `500 000 · ${H('1,06', 8)} ≈ 796 924 Ft`) },
      { say: 'Tehát 8 év után a B bankban lesz több, 16 924 forinttal. Pedig ott kisebb a kamatláb!', show: valasz('a) A <b>B bankban</b>, kb. <b>16 924 Ft</b>-tal több.') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: mikor előzi meg?', steps: [
      { say: 'A b) részhez nézzük évről évre! Az egyszerű kamat egyenletesen nő, a kamatos egyre gyorsabban.', show: fej(['év', 'A: egyszerű 7%', 'B: kamatos 6%'], O3) },
      { say: 'Az első évben az A bank 535 ezer, a B bank 530 ezer: az A jobb.', show: tabla(['1.', '535 000', '530 000'], O3) },
      { say: 'Az ötödik évben 675 ezer, illetve 669 113: még mindig az A.', show: tabla(['5.', '675 000', '669 113'], O3) },
      { say: 'A hatodik évben 710 ezer, illetve 709 260: nagyon közel vannak, de még az A van elöl.', show: tabla(['6.', '710 000', '709 260'], O3) },
      { say: 'A hetedik évben 745 ezer, illetve 751 815: a B bank megelőzte!', show: tabla(['7.', '745 000', '<b>751 815</b>'], O3) },
      { say: 'Ezt egyenlettel nem tudnánk logaritmussal megoldani, mert az n a kitevőben és a kitevőn kívül is szerepel. Ezért táblázattal dolgozunk, ezt az érettségin is elfogadják.',
        show: jegyzet('1,06ⁿ &gt; 1 + 0,07n: logaritmussal nem oldható meg ⟶ táblázat, évről évre.') },
      { say: 'Tehát legalább 7 évre kell lekötni. Rövid távon az egyszerű kamat, hosszú távon a kamatos kamat nyer.', show: valasz('b) Legalább <b>7 évre</b>.') },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A kitevő ugyanabban az időegységben legyen, mint a szorzó: havi szorzónál hónap.', show: sor('blue', '1', `havi 1% ⟶ ${H('0,99', 24)} két évre, nem ${H('0,99', 2)}`) },
      { say: 'Kamatlábhoz és átlagos változáshoz gyököt vonunk, nem osztunk.', show: sor('purple', '2', 'kamatláb ⟶ <sup>n</sup>√ (gyök), nem : n') },
      { say: 'Időtartamnál logaritmus, csökkenésnél megfordul a reláció, és mindig ellenőrizd a két szomszédos egész évet!', show: sor('red', '3', 'idő ⟶ lg;   csökkenésnél megfordul;   próbáld ki a két szomszédos évet') },
      { say: 'A kerekítésnél a kérdés dönt: ha legalább annyinak kell lennie, felfelé kerekítesz. És ha évszámot kérdeznek, évszámot írj!', show: sor('green', '4', '„legalább” ⟶ felfelé;   „melyik évben” ⟶ évszám') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy érettségi feladat, 21 pont, és négy gyakorló feladat! Jöjjön a házi kihívás: évi 9 százalékos kamatos kamat mellett hány év alatt háromszorozódik meg egy összeg?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Évi <b>9%</b>-os kamatos kamat mellett legalább hány év alatt <b>háromszorozódik</b> meg egy betét?' } },
      { say: 'Segítség: a kezdőérték nem kell, mert kiesik. Írd fel: 1,09 az n-ediken legalább 3. És a végén próbáld ki a két szomszédos egész évet!', show: jegyzet(`Tipp: ${H('1,09', 'n')} ≥ 3,   n ≥ ${T('lg 3', 'lg 1,09')}`) },
      { say: 'Ezzel a kamatos kamat a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a kamatos kamat! 💪') },
    ] },
  ],
};

// A hosszú feladatdiákat kettébontjuk: az első dián a feladatkártya, a szünet és a megoldás első két lépése,
// (alapból a kártya és a megoldás első két lépése; ha a diánál vag: k áll, akkor az első k lépés),
// a másodikon a megoldás többi része (a kártya nélkül, így a sorok nem zsugorodnak össze).
function bont(slides) {
  const ki = [];
  slides.forEach((d) => {
    if (d.steps.length > 4 && d.steps[0].pause) {
      const { vag = 3, ...dia } = d;
      ki.push({ ...dia, steps: d.steps.slice(0, vag) });
      ki.push({ kicker: d.kicker, title: d.title + (vag === 1 ? ' – megoldás' : ' – folytatás'), steps: d.steps.slice(vag) });
    } else ki.push(d);
  });
  return ki;
}
LECKE.slides = bont(LECKE.slides);
module.exports = LECKE;
