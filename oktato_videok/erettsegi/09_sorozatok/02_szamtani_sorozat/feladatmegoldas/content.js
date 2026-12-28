// Érettségi · 9. Sorozatok · 9.2 Számtani sorozat · FELADATMEGOLDÁS (középszint)
// Nyolc hivatalos (OH) középszintű feladat (2024. okt. 4., 2024. máj. 6., 2022. okt. 16. c), 2025. máj. 16. b), 2020. máj. 17. a),
// 2022. máj. 16. d), 2023. máj. 17. d), 2026. máj. 18. c), d); összesen 41 pont), a pontozás a javítási-értékelési útmutatókból; házi kihívás.
// Már más videóban szerepel, ezért csak visszautalás: 2026. okt. 17. c) (6.3 FM), 2021. okt. 17. a) (7.2 FM).
// A vegyes (számtani és mértani) 2021. máj. 17. b) a 9.4-nek maradt. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const a = (i) => `a<sub>${i}</sub>`;
const Sn = (i) => `S<sub>${i}</sub>`;
const N = (x) => `${x}<sup>2</sup>`;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say, pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

module.exports = {
  id: 'erettsegi_9_2_szamtani_sorozat_feladatmegoldas',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Számtani sorozat – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a számtani sorozatot. Most nyolc igazi érettségi feladaton gyakorolunk, ez összesen 41 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy toronyóra minden egész órakor annyit üt, ahány óra van: egykor egyet, kettőkor kettőt, tizenkettőkor tizenkettőt. Hányat üt egy teljes nap alatt?',
      show: [{ t: 'emoji', e: '🕰️', at: 0.15 }, { t: 'iras', text: '1 + 2 + … + 12, egy nap alatt?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz rövid kérdés az első részből, nézőtér, játékpontok, faültetés, eladások, szőlősor és egy repülőtér.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rövid kérdések', szo: 'rövid' }, { html: 'Nézőtér, pontszámok', szo: 'nézőtér' },
        { html: 'Faültetés, eladások', szo: 'faültetés' }, { html: 'Szőlősor, repülőtér', szo: 'szőlősor' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.2', title: 'Számtani sorozat – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Az első és a hetedik tagból', steps: [
      KARTYA('Az első feladat 2024 októberéből. Egy számtani sorozat első tagja 6, hetedik tagja 36. Add meg a sorozat negyedik tagját! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        1, 1, '2024. október · I. rész, 4. feladat', 2, 'Egy számtani sorozat első tagja 6, hetedik tagja pedig 36. Adja meg a sorozat negyedik tagját!'),
      { say: 'Az 1. és a 7. tagtól a 4. tag ugyanolyan messze van, 3-3 lépésre. Ezért a 4. tag a kettő átlaga: 6 plusz 36 osztva 2-vel, az 21.', show: sor('blue', '1', `${a(4)} = ${tort(`${a(1)} + ${a(7)}`, '2')} = ${tort('6 + 36', '2')} = 21`) },
      { say: 'A másik út: 6 lépés 30-at tesz ki, tehát d egyenlő 5, és a 4. tag 6 plusz 3-szor 5, az is 21.', show: sor('green', '✓', `Ellenőrzés: d = ${tort('36 − 6', '6')} = 5,   ${a(4)} = 6 + 3 · 5 = 21 ✓`) },
      { say: 'A negyedik tag 21. Ez 2 pont.', show: valasz(`${a(4)} = <b>21</b>          (2 pont)`) },
      { say: 'A tipikus hiba: 7 lépéssel számolnak 6 helyett, és d-re 30 osztva 7 jön ki. Az 1. tagtól a 7.-ig csak 6 lépés vezet!', show: jegyzet('1. tagtól a 7.-ig: 6 lépés, nem 7!') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Különbségből a differencia', steps: [
      KARTYA('A második feladat 2024 májusából. Egy számtani sorozat nyolcadik tagja 6-tal nagyobb, mint a negyedik tagja. A sorozat hatodik tagja 6. Számítsd ki az első 6 tag összegét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        2, 1, '2024. május · I. rész, 6. feladat', 4, 'Egy számtani sorozat nyolcadik tagja 6-tal nagyobb, mint a negyedik tagja. A sorozat hatodik tagja 6. Számítsa ki a sorozat első 6 tagjának az összegét! Megoldását részletezze!'),
      { say: 'A 4. tagtól a 8.-ig 4 lépés vezet, tehát a különbségük 4d, és ez 6. Osztok 4-gyel: d egyenlő 1,5.', show: [lev(`${a(8)} − ${a(4)}`, '6', `${a(8)} = ${a(4)} + 4d`), lev('4d', '6', ': 4'), lev('d', '1,5')] },
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: az első tag és az összeg', steps: [
      { say: 'Az első tag kell. A 6. tag az első tag plusz 5d, vagyis 6 egyenlő a 1 plusz 7,5. Kivonok 7,5-et: az első tag mínusz 1,5. Negatív, ez nem baj!', show: [lev(`${a(1)} + 5 · 1,5`, '6', '− 7,5'), lev(a(1), '−1,5')] },
      { say: 'Az első és a hatodik tag megvan, jöhet az összeg: mínusz 1,5 plusz 6, az 4,5, a fele 2,25, szorozva 6-tal: 13,5.', show: [lev(Sn(6), `${tort('−1,5 + 6', '2')} · 6`, null, { uj: true }), lev('', '2,25 · 6 = 13,5')] },
      { say: 'Ellenőrzés: a tagok mínusz 1,5, 0, 1,5, 3, 4,5, 6. Az összegük 13,5.', show: [sor('green', '✓', 'Ellenőrzés: −1,5 + 0 + 1,5 + 3 + 4,5 + 6 = 13,5 ✓'), valasz(`${Sn(6)} = <b>13,5</b>`)] },
      { say: 'Ez 4 pont: a differencia, az első tag, az összegképlet és az eredmény 1-1 pont. A részletezésért is jár pont, ezért ne csak a végeredményt írd le!', show: pontok('d = 1,5: 1 + a₁ = −1,5: 1 + összegképlet: 1 + 13,5: 1') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Székek a színházban', steps: [
      KARTYA('A harmadik feladat 2022 októberéből. A színház 15 soros nézőterén a második sortól kezdve minden sorban ugyanannyival több szék van, mint az előzőben. A hatodik sorban 26, a tizedik sorban 34 szék van. Hány szék van összesen a nézőtéren? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        3, 1, '2022. október · II. rész, 16. c)', 5, 'A színház 15 soros nézőterén a második sortól kezdve minden sorban ugyanannyival több szék van, mint az előző sorban. A hatodik sorban 26 szék, a tizedik sorban 34 szék van.\nHány szék van összesen a nézőtéren?'),
      { say: 'A sorok székszámai számtani sorozatot alkotnak. Ezt írd le, ezért is jár pont! A 6. sortól a 10.-ig 4 lépés, ez 8 szék. Egy lépés 2.', show: [lev(`${a(10)} − ${a(6)}`, '34 − 26', `${a(10)} = ${a(6)} + 4d`), lev('4d', '8', ': 4'), lev('d', '2')] },
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: az összes szék', steps: [
      { say: 'Az első sor: a 6. tag az első plusz 5d, vagyis a 1 plusz 10 egyenlő 26. Kivonok 10-et: az első sorban 16 szék van. A 15. sorban 16 plusz 14-szer 2, az 44.', show: [lev(`${a(1)} + 5 · 2`, '26', '− 10'), lev(a(1), '16'), lev(a(15), '16 + 14 · 2 = 44', null, { uj: true })] },
      { say: 'Összesen: 16 plusz 44 az 60, a fele 30, szorozva 15-tel: 450 szék.', show: [lev(Sn(15), `${tort('16 + 44', '2')} · 15`, null, { uj: true, tone: 'purple' }), lev('', '30 · 15 = 450', null, { tone: 'purple' })] },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: egy elegánsabb út', steps: [
      { say: 'Az útmutató egy elegáns utat is mutat: 15 sor közül a középső a 8. sor, ez a 6. és a 10. átlaga, 30. Az összeg 15-ször a középső tag, 450.', show: sor('green', '✓', `Másképp: ${a(8)} = ${tort('26 + 34', '2')} = 30,   ${Sn(15)} = 15 · ${a(8)} = 450 ✓`) },
      { say: 'A nézőtéren 450 szék van. Ez 5 pont.', show: [valasz('<b>450</b> szék van a nézőtéren.'), pontok('számtani sorozat: 1 + különbség 8: 1 + d = 2: 1 + a₁ = 16: 1 + 450: 1')] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Pontszámok egy játékban', steps: [
      KARTYA('A negyedik feladat 2025 májusából. Egy játékban 12 szintet lehet teljesíteni. Az egymást követő szintekért kapható pontszámok között mindig ugyanannyi a különbség. A negyedik szintért 630, a hetedikért 990 pont jár. Mennyi az összpontszáma annak, aki mind a 12 szintet teljesítette? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        4, 2, '2025. május · II. rész, 16. b)', 6, 'Egy telefonos játékban 12 szintet lehet teljesíteni. Az egymást követő szintek teljesítéséért kapható pontszámok között mindig ugyanannyi a különbség. A negyedik szint teljesítéséért 630 pont, a hetedik szintért 990 pont jár. A játék végén a játékos összpontszámát a teljesített szintekért járó pontszámok összege adja.\nMennyi az összpontszáma annak a játékosnak, aki teljesítette mind a 12 szintet?'),
      { say: 'A szintekért járó pontok számtani sorozatot alkotnak. A 4. és a 7. szint között 3 lépés: 990 mínusz 630 az 360, tehát d egyenlő 120.', show: [lev(`${a(7)} − ${a(4)}`, '990 − 630', `${a(7)} = ${a(4)} + 3d`), lev('3d', '360', ': 3'), lev('d', '120')] },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: az összpontszám', steps: [
      { say: 'Az első szint: a 1 plusz 3-szor 120 egyenlő 630. Kivonok 360-at: az első tag 270.', show: [lev(`${a(1)} + 3 · 120`, '630', '− 360'), lev(a(1), '270')] },
      { say: 'Az összpontszám az első 12 tag összege. A második alakkal: 540 plusz 11-szer 120, az 1860, a fele 930, szorozva 12-vel: 11 160.', show: [lev(Sn(12), `${tort('2 · 270 + 11 · 120', '2')} · 12`, null, { uj: true }), lev('', '930 · 12 = 11 160')] },
      { say: 'Ellenőrzés: a 12. szint 270 plusz 11-szer 120, az 1590. Az első és az utolsó átlaga 930, ez stimmel.', show: [sor('green', '✓', `Ellenőrzés: ${a(12)} = 1590,   ${tort('270 + 1590', '2')} = 930 ✓`), valasz('Az összpontszám <b>11 160</b> pont.')] },
      { say: 'Ez 6 pont. A tipikus hiba: valaki csak a 12. szint pontszámát, 1590-et adja meg. A kérdés az összpontszám, az összeg!', show: [pontok('számtani sorozat 1 + a₄, a₇ 1 + 3d = 360: 1 + d = 120: 1 + a₁ = 270: 1 + 11 160: 1'), jegyzet('„összpontszám” ⟶ összeg, nem a 12. tag!')] },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Faültetés: az összegből az első tag', steps: [
      KARTYA('Az ötödik feladat 2020 májusából. Egy erdészetben 30 nap alatt összesen 3000 fát akarnak elültetni úgy, hogy a második naptól minden nap 2-vel többet ültetnek, mint előző nap. Hány fát kell elültetni az első napon, és hányat a 30. napon? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        5, 2, '2020. május · II. rész, 17. a)', 5, 'Egy erdészetben azt tervezték, hogy 30 nap alatt összesen 3000 fát ültetnek el úgy, hogy a második naptól kezdve minden nap 2-vel több fát ültetnek el, mint az azt megelőző napon.\nHány fát kellett elültetni az első napon, és hány fát kellett elültetni a 30. napon a terv teljesítéséhez?'),
      { say: 'A naponta elültetett fák száma számtani sorozat, a differencia 2, és az első 30 tag összege 3000. Itt az első tag az ismeretlen, ezért a második alak kell.', show: sor('blue', '1', `d = 2,   n = 30,   ${Sn(30)} = 3000,   ${a(1)} = ?`) },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: az egyenlet', steps: [
      { say: 'Beírom az adatokat: 2a 1 plusz 29-szer 2, osztva 2-vel, szorozva 30-cal, egyenlő 3000. A 30 per 2 az 15, ezzel elosztom mindkét oldalt.', show: [lev(`${tort(`2${a(1)} + 29 · 2`, '2')} · 30`, '3000', ': 15'), lev(`2${a(1)} + 58`, '200', '− 58')] },
      { say: '2a 1 plusz 58 egyenlő 200. Kivonok 58-at: 2a 1 egyenlő 142. Osztok 2-vel: az első tag 71.', show: [lev(`2${a(1)}`, '142', ': 2'), lev(a(1), '71')] },
      { say: 'A 30. nap: 71 plusz 29-szer 2, az 129.', show: lev(a(30), '71 + 29 · 2 = 129', null, { uj: true }) },
      { say: 'Ellenőrzés: 71 plusz 129 az 200, a fele 100, szorozva 30-cal: 3000. Stimmel!', show: [sor('green', '✓', `Ellenőrzés: ${tort('71 + 129', '2')} · 30 = 3000 ✓`), valasz('Az első napon <b>71</b>, a 30. napon <b>129</b> fát.')] },
      { say: 'Ez 5 pont: a sorozat felismerése 1, az egyenlet 2, a két eredmény 1-1 pont.', show: pontok('számtani sorozat, d = 2: 1 + egyenlet: 2 + 71: 1 + 129: 1') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Eladások: az összegből a differencia', steps: [
      KARTYA('A hatodik feladat 2022 májusából. Egy autókereskedő januárban 65 autót ad el, februártól kezdve minden hónapban ugyanannyival növelné az eladást. Az éves terv szerint összesen 1110 autó a cél. Hány darabbal kell növelnie hónapról hónapra? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        6, 2, '2022. május · II. rész, 16. d)', 5, 'Egy autókereskedő a következő évre üzleti tervet készít. A terv szerint januárban 65 darab autót ad el, februártól kezdve pedig havonta egyre több autó eladásával számol: minden hónapban ugyanannyival növelné az értékesített autók számát az azt megelőző hónaphoz képest. Az éves terv szerint összesen 1110 darab autó eladása a cél.\nHány darabbal kell növelnie hónapról hónapra az eladást a terv szerint?'),
      { say: 'A havi eladások számtani sorozat: első tag 65, 12 hónap, az összeg 1110. Most a differencia az ismeretlen.', show: sor('blue', '1', `${a(1)} = 65,   n = 12,   ${Sn(12)} = 1110,   d = ?`) },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: az egyenlet', steps: [
      { say: 'A második alakkal: 130 plusz 11d, osztva 2-vel, szorozva 12-vel, egyenlő 1110. A 12 per 2 az 6, ezzel elosztom mindkét oldalt: 130 plusz 11d egyenlő 185.', show: [lev(`${tort('2 · 65 + 11d', '2')} · 12`, '1110', ': 6'), lev('130 + 11d', '185', '− 130')] },
      { say: 'Kivonok 130-at: 11d egyenlő 55. Osztok 11-gyel: d egyenlő 5.', show: [lev('11d', '55', ': 11'), lev('d', '5')] },
      { say: 'Ellenőrzés: a decemberi eladás 65 plusz 55, az 120. 65 plusz 120 az 185, a fele 92,5, szorozva 12-vel: 1110.', show: [sor('green', '✓', `Ellenőrzés: ${a(12)} = 120,   ${tort('65 + 120', '2')} · 12 = 1110 ✓`), valasz('Havonta <b>5</b> darabbal kell növelnie az eladást.')] },
      { say: 'Ez 5 pont. Figyeld meg: ugyanaz a képlet, csak most a d az ismeretlen. Mindig az a képlet kell, amelyikben az ismeretlen benne van!', show: pontok('számtani sorozat 1 + adatok 1 + egyenlet: 2 + d = 5: 1') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Szőlőtőkék: hány sor?', steps: [
      KARTYA('A hetedik feladat 2023 májusából. Egy szőlőben az első sorba 120, az utolsóba 240 tőkét ültettek, és a második sortól minden sorba ugyanannyival többet. Összesen 7380 tőke van. Az első 20 sorba olaszrizling került. Hány olaszrizlingtőke van? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        7, 3, '2023. május · II. rész, 17. d)', 7, 'Egy trapéz alakú területre szőlőt telepítettek, az első sorba 120 szőlőtőkét, az utolsóba 240-et. A második sortól kezdve minden sorba ugyanannyival több szőlőtőke került, mint az előzőbe. Összesen 7380 darab szőlőtőkét ültettek el.\nAz első 20 sorba kizárólag olaszrizlingtőke került, és máshova ebből a fajtából nem ültettek. Számítsa ki a telepített olaszrizlingtőkék számát!'),
      { say: 'Ez nehezebb, mert nem tudjuk, hány sor van, és a differenciát sem. De az első és az utolsó tag megvan, így az első összegképlet egyből kiadja a sorok számát!',
        show: sor('blue', '1', `${a(1)} = 120,   ${a('n')} = 240,   ${Sn('n')} = 7380   ⟶   n = ?`) },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: hány sor, mennyi a d?', steps: [
      { say: '120 plusz 240, osztva 2-vel, szorozva n-nel, egyenlő 7380. Az átlag 180, tehát 180n egyenlő 7380. Osztok 180-nal: n egyenlő 41.',
        show: [lev(`${tort('120 + 240', '2')} · n`, '7380', 'összevonás'), lev('180n', '7380', ': 180'), lev('n', '41')] },
      { say: '41 sor van, ez legalább 20, tehát van értelme az első 20 sorról beszélni. Az 1. sortól a 41.-ig 40 lépés vezet: 120 plusz 40d egyenlő 240. Kivonok 120-at, osztok 40-nel: d egyenlő 3.', show: [lev('120 + 40d', '240', '− 120', { uj: true }), lev('40d', '120', ': 40'), lev('d', '3')] },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: az első 20 sor', steps: [
      { say: 'Most az első 20 sor összege: a 20. sorban 120 plusz 19-szer 3, az 177 tőke.', show: lev(a(20), '120 + 19 · 3 = 177', null, { tone: 'purple' }) },
      { say: 'Az összeg: 120 plusz 177 az 297, a fele 148,5, szorozva 20-szal: 2970.', show: [lev(Sn(20), `${tort('120 + 177', '2')} · 20`, null, { tone: 'purple' }), lev('', '148,5 · 20 = 2970', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: az összes sorra 120 plusz 40-szer 3, az valóban 240, és 180-szor 41 az 7380.', show: sor('green', '✓', `Ellenőrzés: ${a(41)} = 120 + 40 · 3 = 240 ✓      ${Sn(41)} = 180 · 41 = 7380 ✓`) },
      { say: 'Az olaszrizlingtőkék száma 2970.', show: valasz('<b>2970</b> olaszrizlingtőkét telepítettek.') },
      { say: 'Ez 7 pont: a sorozat felismerése 1, az összeg egyenlete 1, n egyenlő 41: 1, a d egyenlete és értéke 1-1, és az első 20 tag összege 2 pont.', show: telj(pontok('számtani sorozat 1 + 180n = 7380: 1 + n = 41: 1 + 240 = 120 + 40d: 1 + d = 3: 1 + S₂₀ = 2970: 2')) },
      { say: 'A tipikus hiba: a 7380-at osztják valahogy 20 felé, vagy a 41 sor helyett 40-nel számolnak. Az első kérdés mindig: mit ismerek, és melyik képletben van csak egy ismeretlen?', show: jegyzet('Melyik képletben van <b>egyetlen</b> ismeretlen? Az első tag és az utolsó tag megvan ⟶ n jön!') },
      { say: 'Ugyanilyen, a hónapokat számoló összegfeladat a 2026. októberi videóblog is. Azt a 6.3-as videóban, a másodfokú egyenleteknél már megoldottuk.', show: sor('indigo', '↺', 'Hasonló: 2026. október, 17. c) (videóblog, 500 ezer megtekintés) – a 6.3-as videóban') },
    ] },
    // 17
    { kicker: '8. feladat', title: 'A repülőtér utasforgalma', steps: [
      KARTYA('A nyolcadik feladat 2026 májusából. 2025-ben a budapesti repülőtér éves utasforgalma 19,6 millió volt. Tegyük fel, hogy a következő évtől minden évben 900 ezerrel nő. A c) részben: 2025-öt követően hányadik évben éri el a 30 milliót? A d) részben: a 2025 és 2040 közötti 16 évben hány utas fordul meg összesen? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        8, 3, '2026. május · II. rész, 18. c), d)', 7, '2025-ben a Liszt Ferenc Nemzetközi Repülőtér éves utasforgalma 19,6 millió fő volt. […]\nc) Tegyük fel, hogy a következő évtől kezdve minden évben 900 ezerrel nő az éves utasforgalom. Határozza meg, hogy ezzel a feltételezéssel élve 2025-öt követően hányadik évben éri el a repülőtér éves utasforgalma a 30 millió főt!   (4 pont)\nd) Évi 900 ezres növekedést feltételezve a 2025. január 1. és 2040. december 31. közötti 16 évben hány utas fordul meg összesen a repülőtéren?   (3 pont)'),
      { say: 'Számoljunk millió főben! 2025 után n évvel az utasforgalom 19,6 plusz 0,9n. Ennek kell elérnie a 30-at.', show: sor('blue', 'c', 'n évvel 2025 után:   19,6 + 0,9n   (millió fő)') },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: c) rész, hányadik évben?', steps: [
      { say: '19,6 plusz 0,9n legalább 30. Kivonok 19,6-ot: 0,9n legalább 10,4. Osztok 0,9-del: n legalább kb. 11,56.', show: [lev('19,6 + 0,9n', '30', '− 19,6', { jel: '≥' }), lev('0,9n', '10,4', ': 0,9', { jel: '≥' }), lev('n', '11,56', 'kerekítve', { jel: '≥' })] },
      { say: 'Az n egész, ezért a legkisebb jó érték a 12. A 2025-öt követő 12. évben, vagyis 2037-ben éri el a 30 milliót.', show: sor('blue', '•', 'n = 11: 29,5 millió < 30      n = 12: 30,4 millió ≥ 30 ✓   ⟶   a 12. évben (2037)') },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: d) rész, az összes utas', steps: [
      { say: 'A d) részben az éves számok számtani sorozatot alkotnak: első tag 19,6, a 2025-ös év, differencia 0,9, és 16 év összege kell.', show: [sor('purple', 'd', `${a(1)} = 19,6,   d = 0,9,   n = 16`), lev(a(16), '19,6 + 15 · 0,9 = 33,1', null, { tone: 'purple' })] },
      { say: 'Az összeg: 19,6 plusz 33,1 az 52,7, a fele 26,35, szorozva 16-tal: 421,6 millió.', show: [lev(Sn(16), `${tort('19,6 + 33,1', '2')} · 16`, null, { tone: 'purple' }), lev('', '26,35 · 16 = 421,6', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: az átlagos év 26,35 millió, ez 19,6 és 33,1 között középen van. 16 év alatt ez 421,6 millió.', show: sor('green', '✓', 'Ellenőrzés: átlag 26,35 millió/év · 16 év = 421,6 millió ✓') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: válasz és pontozás', steps: [
      { say: 'A válaszok: a c) részben a 2025-öt követő 12. évben, a d) részben körülbelül 421,6 millió utas.', show: valasz('c) a <b>12. évben</b> (2037)      d) <b>421,6 millió</b> (kb. 422 millió) utas') },
      { say: 'A c) rész 4 pont: a képlet, az egyenlőtlenség, a megoldása, és a válasz 1-1 pont. Egyenlettel is lehet dolgozni, az is teljes pontot ér.', show: pontok('c): 19,6 + 0,9n: 1 + egyenlőtlenség: 1 + n > 11,56: 1 + 12. év: 1') },
      { say: 'A d) rész 3 pont: a számtani sorozat adatai 1, az összegképlet 1, az eredmény 1.', show: pontok('d): a₁ = 19,6, d = 0,9: 1 + S₁₆ képlete: 1 + 421,6 millió: 1') },
      { say: 'Két csapda van itt. Az első: a c) részben a 11,56-ot nem lehet lefelé kerekíteni, mert a 11. évben még nincs meg a 30 millió. A második: a d) részben 2025-től 2040-ig 16 év van, nem 15!',
        show: jegyzet('„legalább” ⟶ felfelé kerekíts!      2025-től 2040-ig: 2040 − 2025 + 1 = 16 év') },
    ] },
    // 21
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a toronyóra', steps: [
      { say: 'És itt a videó eleji kérdés! A toronyóra egykor egyet üt, kettőkor kettőt, tizenkettőkor tizenkettőt. Hányat üt egy nap alatt?', show: sor('blue', '❓', '1 + 2 + 3 + … + 12 = ?   és egy nap alatt?') },
      { say: 'Fél nap alatt az ütések száma 1-től 12-ig: ez egy számtani sorozat első 12 tagja. Az összeg 1 plusz 12, osztva 2-vel, szorozva 12-vel, az 78.', show: sor('purple', '1', `${Sn(12)} = ${tort('1 + 12', '2')} · 12 = 78`) },
      { say: 'Egy nap alatt az óra kétszer megy körbe, tehát kétszer 78, az 156 ütés.', show: valasz('egy nap alatt <b>156</b> ütés') },
      { say: 'Ugyanaz a trükk, mint Gaussnál: 1 és 12, 2 és 11 együtt mindig 13. Hat ilyen pár van, 6-szor 13 az 78.', show: jegyzet('Párosítással: (1 + 12) + (2 + 11) + … = 6 · 13 = 78') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az első mondatod mindig: a számok számtani sorozatot alkotnak. Erre az útmutató szerint külön pont jár.', show: sor('blue', '1', '„… egy számtani sorozat egymást követő tagjai” – <b>1 pont</b>, írd le!') },
      { say: 'Írd fel, mit tudsz és mi a kérdés: a 1, d, n, a n vagy S n. Utána válaszd azt a képletet, amelyikben csak egy ismeretlen van.', show: sor('purple', '2', `adatok: ${a(1)}, d, n, ${a('n')}, ${Sn('n')}   ⟶   az a képlet, amelyben <b>egy</b> ismeretlen van`) },
      { say: 'Döntsd el: egy tagot vagy az összeget kérdezik. Az „összesen” mindig összeget jelent.', show: sor('amber', '3', '„összesen”, „összpontszám” ⟶ összeg;   „a 30. napon” ⟶ egy tag') },
      { say: 'És a végén ellenőrizz! Az összeg osztva a tagok számával az átlag, ennek az első és az utolsó tag között középen kell lennie.', show: sor('green', '4', `ellenőrzés: ${Sn('n')} : n = ${tort(`${a(1)} + ${a('n')}`, '2')}`) },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc érettségi feladat, 41 pont! Jöjjön a házi kihívás: egy számtani sorozat első 10 tagjának összege 145, a 10. tagja 28. Add meg az első tagját és a differenciáját!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: `Egy számtani sorozat első 10 tagjának összege 145, a 10. tagja 28.\nAdd meg a sorozat első tagját és differenciáját!` } },
      { say: 'Segítség: az összegképletben az első tag az egyetlen ismeretlen, ha az utolsó tag megvan.', show: jegyzet(`Tipp: ${Sn(10)} = ${tort(`${a(1)} + ${a(10)}`, '2')} · 10`) },
      { say: 'Ezzel a számtani sorozat a zsebedben van. A következő videóban a mértani sorozat jön. Ügyes voltál, szia!', show: eredmeny('Megvan a számtani sorozat! 💪') },
    ] },
  ],
};
