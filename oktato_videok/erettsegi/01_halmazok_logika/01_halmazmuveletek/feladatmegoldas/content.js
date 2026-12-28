// Érettségi · 1. Halmazok és logika · 1.1 Halmazok, halmazműveletek, Venn-diagram · FELADATMEGOLDÁS (középszint)
// Valódi érettségi feladatok (OH, 2020–2026); a végeredmények és a pontozás a hivatalos javítási útmutatóból.
// Párja: ../tananyag. Hangfájlok: 02 … 15.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET, lev } = require('../../../../engine/elemek');
const { ket, harom } = require('../../../../engine/halmazabra');

const FA = (id) => harom({ id, u: '3000 fa', nevek: ['N', 'B', 'F'], cimkek: ['N (45)', 'B (30)', 'F (20)'],
  ertek: { abc: 2, ab: 19, ac: 11, bc: 2, a: 13, b: 7, c: 5, ki: 2941 } });

module.exports = {
  id: 'erettsegi_1_1_halmazmuveletek_feladatmegoldas',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Halmazok, Venn-diagram – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átvettük a halmazműveleteket, a Venn-diagramot és a logikai szitát. Most jöjjenek az igazi érettségi feladatok!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Nyolc feladat vár rád, mindegyik valódi középszintű érettségiből, összesen 34 pontért. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Először rövid feladatok jönnek az első részből, aztán egyenlettel megoldható létszámos feladat, és végül a háromhalmazos nagy feladatok. Azt is megmutatom, mire jár a pont.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Műveletek, I. rész', szo: 'rövid' },
        { html: 'Létszám egyenlettel', szo: 'egyenlettel' },
        { html: 'Három halmaz, II. rész', szo: 'háromhalmazos' },
        { html: 'Mire jár a pont?', szo: 'mire jár' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.1', title: 'Halmazok, Venn-diagram – érettségi feladatok', steps: [] },
    // 2
    { kicker: 'I. rész', title: '1. feladat: A három alapművelet', steps: [
      { say: 'Bemelegítésnek egy igazi ajándékfeladat 2024-ből. Adott az A halmaz: 1, 2, 3, 4, és a B halmaz: 1, 2, 4, 8. Add meg a metszetüket, az uniójukat és az A mínusz B halmazt!',
        show: feladat(1, 1, '2024. október · I. rész, 1.', 3, 'Adott az A = {1; 2; 3; 4} és a B = {1; 2; 4; 8} halmaz. Elemei felsorolásával adja meg az A ∩ B, az A ∪ B és az A \\ B halmazokat!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Metszet: ami mindkettőben benne van. Ez az 1, a 2 és a 4.', show: sor('indigo', '∩', 'A ∩ B = {1; 2; 4}') },
      { say: 'Unió: minden, ami legalább az egyikben benne van: 1, 2, 3, 4 és 8.', show: sor('purple', '∪', 'A ∪ B = {1; 2; 3; 4; 8}') },
      { say: 'A mínusz B: az A elemei közül kihúzzuk a közöseket. Egyedül a 3 marad.', show: sor('red', '\\', 'A \\ B = {<s>1</s>; <s>2</s>; 3; <s>4</s>} = {3}') },
      { say: 'Mindhárom halmaz egy-egy pontot ér. A 8-at ne írd be a különbségbe, mert az nem A-ból való!', show: pontok('halmazonként 1–1 pont') },
    ] },
    // 3
    { kicker: 'I. rész', title: '2. feladat: Van benne komplementer is!', steps: [
      { say: 'Második feladat. Az alaphalmaz az egyjegyű pozitív egész számok halmaza. A a prímszámok, B a 3-mal osztható számok halmaza. Add meg B komplementerét, és az A mínusz B halmazt!',
        show: feladat(2, 1, '2023. május · I. rész, 3.', 3, 'Alaphalmaz: az egyjegyű pozitív egész számok.   A: a prímszámok,   B: a 3-mal osztható számok halmaza.\nElemei felsorolásával adja meg a <span class="kom">B</span> és az A \\ B halmazt!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Először írjuk fel a két halmazt! Egyjegyű prímek: 2, 3, 5, 7. Az 1 nem prímszám! 3-mal oszthatók: 3, 6, 9.',
        show: sor('blue', '1', 'A = {2; 3; 5; 7}       B = {3; 6; 9}') },
      { say: 'B komplementere: az alaphalmazból, vagyis az 1-től 9-ig terjedő számokból kivesszük a 3-at, a 6-ot és a 9-et.',
        show: sor('cyan', '2', '<span class="kom">B</span> = {1; 2; 4; 5; 7; 8}') },
      { say: 'A mínusz B: a prímek közül kivesszük a 3-at. Marad a 2, az 5 és a 7.', show: sor('red', '3', 'A \\ B = {2; <s>3</s>; 5; 7} = {2; 5; 7}') },
      { say: 'Két tipikus hiba van: az 1-et prímnek venni, vagy a 0-t beleírni az alaphalmazba. A 0 nem pozitív!',
        show: jegyzet('Az <b>1 nem prím</b>, a <b>0 nem pozitív</b>!') },
    ] },
    // 4
    { kicker: 'I. rész', title: '3. feladat: Keressük meg B-t!', steps: [
      { say: 'Harmadik feladat: most visszafelé kell gondolkodni. Ismerjük A-t, a metszetet és az uniót. Mi lehet a B halmaz?',
        show: feladat(3, 2, '2022. május · I. rész, 1.', 2, 'A = {2; 3; 5},   A ∩ B = {2; 3},   A ∪ B = {1; 2; 3; 4; 5}.\nElemei felsorolásával adja meg a B halmazt!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'A metszet elemei biztosan benne vannak B-ben: a 2 és a 3.', show: sor('indigo', '1', 'A ∩ B-ből:   2, 3 ∈ B') },
      { say: 'Az unióban ott van az 1 és a 4 is, de ezek nincsenek A-ban. Akkor csak B-ből jöhettek!', show: sor('purple', '2', '1 és 4 nincs A-ban   ⟹   1, 4 ∈ B') },
      { say: 'És az 5? Az benne van A-ban, de nincs a metszetben. Tehát B-ben nincs benne.', show: sor('red', '3', '5 ∈ A, de 5 ∉ A ∩ B   ⟹   5 ∉ B') },
      { say: 'B tehát: 1, 2, 3, 4.', show: valasz('B = {<b>1; 2; 3; 4</b>}') },
      { say: 'Két pontot ér, és egyetlen hibás elem már egy pontba kerül. Ha bizonytalan vagy, rajzold fel a két kört!', show: pontok('2 pont, egy hiba esetén 1 pont') },
    ] },
    // 5
    { kicker: 'I. rész', title: '4. feladat: Se nem sportol, se nem zenél', steps: [
      { say: 'Negyedik feladat, 2026 októberéből. Egy 67 fős évfolyamból 40-en sportolnak, 24-en zenélnek, 10-en mindkettőt csinálják. Hányan vannak, akik se nem sportolnak, se nem zenélnek? Itt az indoklást is kérik!',
        show: feladat(4, 1, '2026. október · I. rész, 5.', 3, '67 fős évfolyam: 40-en sportolnak, 24-en zenélnek, közöttük 10-en sportolnak és zenélnek is. Hányan vannak, akik <b>se nem sportolnak, se nem zenélnek</b>? Válaszát indokolja!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Logikai szita: 40 meg 24 mínusz 10, az 54. Ennyien csinálnak legalább egyet.', show: sor('blue', '1', '40 + 24 − 10 = 54   legalább az egyiket') },
      { say: 'A többiek egyiket sem: 67 mínusz 54, az 13.', show: valasz('67 − 54 = <b>13</b> tanuló') },
      { say: 'Tipikus hiba: 67 mínusz 40 mínusz 24, az 3. Itt elfelejtették, hogy 10 embert kétszer vontak le.', show: sor('red', '✗', '<s>67 − 40 − 24 = 3</s>     10 embert kétszer vontunk le!') },
      { say: 'Az 54 két pontot ér, a 13 egyet. Ha csak a 13-at írod le, az indoklás pontjait elveszíted!', show: pontok('54 ⟶ 2 pont,   13 ⟶ 1 pont. Írd le a számolást!') },
    ] },
    // 6
    { kicker: 'II. rész', title: '5. feladat: Kétszer annyian', steps: [
      { say: 'Ötödik feladat, már a második részből. Egy osztályban kétszer annyian járnak matekfakultációra, mint fizikára. Összesen 15 diák jár valamelyikre, és 6-an mindkettőre. Hányan járnak matekra, de fizikára nem?',
        show: feladat(5, 2, '2021. október · II. rész, 18. a)', 4, 'Kétszer annyian járnak matematikafakultációra, mint fizikára. Összesen 15 diák jár a kettő közül valamelyikre, közülük 6-an mindkettőre. Hányan járnak <b>matematikára, de fizikára nem</b>?') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Nem ismerjük a létszámokat, ezért jelöljük a fizikásokat x-szel! A matekosok kétszer ennyien vannak: 2x.', show: sor('blue', '•', 'fizika: x       matematika: 2x') },
      { say: 'A szita szerint 2x plusz x mínusz 6 egyenlő 15. Összevonjuk az x-eket: 3x mínusz 6 egyenlő 15.', show: [lev('2x + x − 6', '15', 'összevonás'), lev('3x − 6', '15', '+ 6')] },
      { say: 'Mindkét oldalhoz hozzáadunk 6-ot: 3x egyenlő 21. Osztunk 3-mal: x egyenlő 7. Ennyi a fizikás, matekra pedig kétszer 7, vagyis 14-en járnak.', show: [lev('3x', '21', ': 3'), lev('x', '7', 'matematika:  2 · 7 = 14')] },
      { say: 'Vigyázz, még nem ez a válasz! A csak matekosok kellenek: 14 mínusz 6, az 8.', show: valasz('14 − 6 = <b>8</b> diák') },
      { say: 'Ellenőrzés: 8 csak matekos, 6 közös, 1 csak fizikás, az összesen 15. Stimmel!', show: sor('green', '✓', 'Ellenőrzés:  8 + 6 + 1 = 15') },
    ] },
    // 7
    { kicker: 'II. rész', title: '6. feladat: Oszthatóság és satírozás', steps: [
      { say: 'Hatodik feladat, 2026 májusából. Az alaphalmaz az 50-nél kisebb pozitív egészek halmaza. A a 2-vel, B a 3-mal, C az 5-tel osztható számok halmaza.',
        show: feladat(6, 2, '2026. május · II. rész, 14. a), b)', 6, 'H: az 50-nél kisebb pozitív egész számok.\nA = {2-vel osztható számok},   B = {3-mal osztható számok},   C = {5-tel osztható számok}\na)  Jelölje satírozással a  C \\ (A ∪ B)  halmazt, és sorolja fel az elemeit!\nb)  Írja fel halmazműveletekkel a satírozott részt (a következő ábrán)!') },
      { say: 'Az a) részben satírozd be a C mínusz A unió B halmazt, és sorold fel az elemeit! A b) résznél fordítva lesz: ott a satírozott részt látod majd, és neked kell felírni műveletekkel. Kezdd az a) résszel!' },
      SZUNET(),
    ] },
    // 8
    { kicker: 'II. rész', title: '6. a) megoldás', steps: [
      { say: 'Olvassuk ki a kifejezést! C mínusz A unió B: benne van C-ben, de nincs benne sem A-ban, sem B-ben.',
        show: harom({ id: 'o', u: 'H: 1–49', cimkek: ['A (2)', 'B (3)', 'C (5)'], ertek: { c: [5, 25, 35] }, size: 60 }) },
      { say: 'Ez tehát C-nek az alsó része, ami kilóg a másik kettőből.', show: { t: 'do', id: 'o', shade: 'C\\(A∪B)', tone: 'purple' } },
      { say: 'És kik laknak itt? Az 5-tel osztható számok, amelyek páratlanok, és 3-mal sem oszthatók: az 5, a 25 és a 35. A 15 és a 45 azért nem jó, mert 3-mal oszthatók.',
        show: [{ t: 'do', id: 'o', put: [0, 1, 2] }, valasz('C \\ (A ∪ B) = {<b>5; 25; 35</b>}')] },
    ] },
    // 9
    { kicker: 'II. rész', title: '6. b) Olvasd le az ábrát!', steps: [
      { say: 'És most a b) rész. Ezt a tartományt satírozták be. Hogyan írnád le halmazműveletekkel?',
        show: [harom({ id: 'p', u: 'H', ertek: {} }), { t: 'do', id: 'p', shade: '(A∩B)\\C', tone: 'amber', delay: 5.2 }] },
      { ...SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Kérdezd meg minden halmaznál: benne van vagy nincs? A-ban benne van, B-ben benne van, C-ben nincs. Tehát A metszet B, mínusz C.',
        show: valasz('(A ∩ B) \\ C') },
      { say: 'Más helyes felírás is létezik, mindegyik teljes pontot ér. A satírozás 2, a felsorolás 2, a felírás is 2 pont.',
        show: pontok('satírozás 2 + elemek 2 + felírás 2') },
    ] },
    // 10
    { kicker: 'II. rész', title: '7. feladat: Háromezer fa', steps: [
      { say: 'Hetedik feladat: 3000 fát vizsgáltak meg. N jelet kapott, ami nem fejlődik jól, B jelet, ami beteg, F jelet, ami megsérült. Egy fa több jelet is kaphatott.',
        show: feladat(7, 3, '2020. május · II. rész, 17. b)', 6, '3000 fa közül N jelet 45, B jelet 30, F jelet 20 kapott.\nN és B jelet 21, N és F jelet 13, B és F jelet 4 fa, mindhárom jelet 2 fa kapta.\nTöltse ki a halmazábrát! Hány fa <b>nem kapott semmilyen jelet</b>?') },
      { say: 'Töltsd ki a halmazábrát, és számold ki, hány fa nem kapott semmilyen jelet!' },
      SZUNET('Rajzolj három kört, és emlékezz az aranyszabályra: belülről kifelé! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 11
    { kicker: 'II. rész', title: '7. megoldás: belülről kifelé', steps: [
      { say: 'Kezdjük a közepén: mindhárom jelet 2 fa kapta.', show: [FA('f'), { t: 'do', id: 'f', put: [0], delay: 5.2 }] },
      { say: 'Jönnek a párok, mindegyikből levonjuk a 2-t! N és B: 21 mínusz 2, az 19. N és F: 13 mínusz 2, az 11. B és F: 4 mínusz 2, az 2.',
        show: { t: 'do', id: 'f', shade: '(N∩B\\F)∪(N∩F\\B)∪(B∩F\\N)', tone: 'amber', put: [1, 2, 3] } },
      { say: 'Csak N: 45-ből elvesszük a 19-et, a 2-t és a 11-et, marad 13.', show: { t: 'do', id: 'f', shade: 'N\\(B∪F)', tone: 'blue', put: [4] } },
      { say: 'Csak B: 30 mínusz 23, az 7. Csak F: 20 mínusz 15, az 5.', show: { t: 'do', id: 'f', shade: '(B\\(N∪F))∪(F\\(N∪B))', tone: 'green', put: [5, 6] } },
      { say: 'A hét belső szám összege 59. Ennyi fa kapott jelet. A többi, 3000 mínusz 59, vagyis 2941 fa egészséges.',
        show: [{ t: 'do', id: 'f', shade: "(N∪B∪F)'", tone: 'cyan', put: [7] }] },
      { say: 'Ellenőrizzük szitával is: 95 mínusz 38 plusz 2, az 59. Stimmel! A válasz: 2941 fa.', show: valasz('3000 − 59 = <b>2941</b> fa') },
    ] },
    // 12
    { kicker: 'II. rész', title: '8. feladat: Három osztályprogram', steps: [
      { say: 'És most a legnehezebb! Egy 33 fős osztály három programot szervezett: színházat, mozit és kirándulást. Mindenki részt vett legalább az egyiken.',
        show: feladat(8, 3, '2022. október · II. rész, 16. b)', 7, '33 fős osztály, mindenki részt vett legalább egy programon. Színházban és moziban is volt 13 fő, színházban és kirándulni is 12 fő, moziban és kirándulni is 10 fő. 4 diák csak egyetlen programon volt ott.\nHányan voltak ott <b>mindhárom</b> programon?') },
      { say: 'Most pont a középső számot kérdezik! Ilyenkor ezt jelöljük x-szel. Ennyit segítek, próbáld meg innen!' },
      SZUNET(),
    ] },
    // 13
    { kicker: 'II. rész', title: '8. megoldás: x a közepén', steps: [
      { say: 'Középre tehát x kerül.', show: [harom({ id: 'x', u: '33 fő', nevek: ['Sz', 'M', 'K'], cimkek: ['Színház', 'Mozi', 'Kirándulás'],
        ertek: { abc: 'x', ab: '13 − x', ac: '12 − x', bc: '10 − x' }, size: 52 }), { t: 'do', id: 'x', put: [0], delay: 5.2 }] },
      { say: 'A párokból most is levonjuk a középsőt: 13 mínusz x, 12 mínusz x, és 10 mínusz x.', show: { t: 'do', id: 'x', shade: '(Sz∩M\\K)∪(Sz∩K\\M)∪(M∩K\\Sz)', tone: 'amber', put: [1, 2, 3] } },
      { say: 'Azt nem tudjuk, hogy a három külső részben külön-külön hányan vannak. De nem is kell! Azt tudjuk, hogy együtt 4-en.',
        show: { t: 'do', id: 'x', shade: '(Sz\\(M∪K))∪(M\\(Sz∪K))∪(K\\(Sz∪M))', tone: 'green', tag: { text: 'ez a három rész együtt: 4 fő', x: 1390, y: 420, tone: 'green' } } },
    ] },
    // 14
    { kicker: 'II. rész', title: '8. megoldás: az egyenlet', steps: [
      { say: 'Mindenki ott volt valahol, ezért az összes rész összege 33. Négy, plusz 13 mínusz x, plusz 12 mínusz x, plusz 10 mínusz x, plusz x egyenlő 33.', show: sor('blue', '•', '4 + (13 − x) + (12 − x) + (10 − x) + x = 33') },
      { say: 'Összevonjuk a bal oldalt. A számok összege 39, az x-ekből mínusz 2x marad: 39 mínusz 2x egyenlő 33.', show: lev('39 − 2x', '33', '+ 2x') },
      { say: 'Mindkét oldalhoz hozzáadunk 2x-et: 39 egyenlő 33 plusz 2x. Kivonunk 33-at: 6 egyenlő 2x.', show: [lev('39', '33 + 2x', '− 33'), lev('6', '2x', ': 2')] },
      { say: 'Osztunk 2-vel: 3 egyenlő x. Tehát hárman vettek részt mindhárom programon.', show: [lev('3', 'x'), valasz('<b>3</b> diák vett részt mindhárom programon')] },
      { say: 'Ellenőrzés: 4 meg 10 meg 9 meg 7 meg 3, az pontosan 33.', show: sor('green', '✓', 'Ellenőrzés:  4 + 10 + 9 + 7 + 3 = 33') },
      { say: 'Az ellenőrzésért itt külön 1 pont járt! És ha valaki csak a kitöltött ábrát adta be indoklás nélkül, a 7 pontból legfeljebb 4-et kapott. Írd le az egyenletet!',
        show: pontok('az ellenőrzés is 1 pont! Indoklás nélkül legfeljebb 4 pont jár.') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, 34 pontnyi érettségi feladatot oldottál meg! Jegyezd meg: mindig belülről kifelé, az ismeretlen középső rész pedig legyen x.',
        show: sor('green', '✓', 'Belülről kifelé  ·  ismeretlen közép: <b>x</b>  ·  a végén ellenőrzés') },
      { say: 'És egy házi kihívás 2025 májusából, 8 pontért. 32 embert kérdeztek meg, az Alfa, a Béta és a Gamma szolgáltatónál volt-e már előfizetésük. Az adatokat a képernyőn látod, állítsd meg, és írd le őket!',
        show: { ...feladat(0, 3, '2025. május · II. rész, 16. c)', 8, '32 fő. Alfa és Béta: 5,  Béta és Gamma: 6,  Alfa és Gamma: 7,  mindhárom: 4,  egyik sem: 1 fő.\nAkik csak az Alfánál voltak, kétszer annyian vannak, mint akik csak a Bétánál, és feleannyian, mint akik csak a Gammánál. Hány főnek volt már előfizetése <b>a Bétánál</b>?'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: a csak bétásokat jelöld x-szel! A végeredmény 10. Ha neked is ennyi jött ki, nagyon jól állsz.', show: jegyzet('Ötlet: csak Béta = x.   Végeredmény: 10 fő') },
      { say: 'A következő témában a számhalmazokkal és az intervallumokkal folytatjuk. Szia!', show: eredmeny('Folytatjuk az intervallumokkal! 💪') },
    ] },
  ],
};
