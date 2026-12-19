// Érettségi · 2. Kombinatorika és gráfok · 2.4 Gráfok alapjai · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../tananyag. Hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const bal = (id, pontok, o) => ({ t: 'graf', id, w: 560, h: 400, bal: true, pontok, ...o });
const telj = (e) => ({ ...e, teljes: true });
const OT = A.kor('ABCDE', 260, 205, 200, 150), HAT = A.kor('ABCDEF', 260, 200, 200, 145);

// szántóföld: A fent végig; B | C; alatta D | E, a D átnyúlik C alá
const FOLD = A.tartomanyok(620, 400, [
  { k: 'A', d: 'M10 10H610V120H10Z', x: 310, y: 66 }, { k: 'B', d: 'M10 120H230V255H10Z', x: 120, y: 190 }, { k: 'C', d: 'M230 120H610V255H230Z', x: 420, y: 190 },
  { k: 'D', d: 'M10 255H380V390H10Z', x: 195, y: 325 }, { k: 'E', d: 'M380 255H610V390H380Z', x: 495, y: 325 }], 540);
// 2021. május 16.: a nyolccsapatos bajnokság gráfja (a feladatlap elrendezésében)
const NYOLC = { F: [190, 45], E: [350, 45], D: [465, 155], C: [465, 310], B: [350, 420], A: [190, 420], H: [75, 310], G: [75, 155] };
const NY_EL = ['FE', 'FA', 'FH', 'EB', 'EA', 'EC', 'GD', 'GH', 'GB', 'DH', 'DA', 'DC', 'HB', 'CA', 'AB'];

module.exports = {
  id: 'erettsegi_2_4_grafok_feladatmegoldas',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a gráfok alapjait: pont, él, fokszám, teljes gráf, fa. Most kilenc igazi érettségi feladaton gyakoroljuk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Papír és ceruza most tényleg kelleni fog, mert sokat fogunk rajzolni. Ha megjelenik ez a jel, állítsd meg a videót, és rajzold meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és rajzold meg!', at: 0.65 }] },
    { say: 'Rajzolással kezdünk, aztán jön egy ismeretségi gráf, egy szántóföld, egy jégkorongbajnokság, és a végén egy gráf, aminek a pontjai számok.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Rajzolás fokszámokból', szo: 'rajzolással' }, { html: 'Ismeretség, szomszédság', szo: 'ismeretségi' },
        { html: 'Bajnokság', szo: 'jégkorongbajnokság' }, { html: 'Számok gráfja', szo: 'számok' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.4', title: 'Gráfok – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Öt pont: 1, 2, 2, 3, 4', steps: [
      { say: 'Rajzolj egy olyan ötpontú gráfot, amelyben a pontok fokszáma 1, 2, 2, 3, 4! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 1, '2024. október · I. rész, 2. feladat', 2, 'Rajzoljon egy olyan ötpontú gráfot, amelyben a pontok fokszáma <b>1, 2, 2, 3, 4</b>.')), telj(SZUNET().show)] },
      { say: 'A legnagyobbal kezdek. Öt pontnál a 4-es fokszám azt jelenti, hogy mindenkivel össze van kötve.', show: [bal('g', OT, { fok: true, h: 360, pontok: A.kor('ABCDE', 260, 185, 195, 125) }), cs('g', { pont: ['A'], tone: 'red', el: ['AB', 'AC', 'AD', 'AE'] }), sor('red', '1', '4-es: mindenkivel')] },
      { say: 'Jön a 3-as: egy éle már van, kell még kettő.', show: [cs('g', { pont: ['B'], tone: 'blue', el: ['BC', 'BD'] }), sor('blue', '2', '3-as: még két él')] },
      { say: 'Ellenőrizzük: 4, 3, 2, 2, 1. Kész is vagyunk!', show: valasz('4, 3, 2, 2, 1 ✓') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Az összeg 10, az egyik 4', steps: [
      { say: 'Rajzolj egy olyan ötpontú gráfot, amelyben a fokszámok összege 10, és az egyik pont fokszáma 4! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, '2026. május · I. rész, 2. feladat', 2, 'Rajzoljon egy olyan ötpontú gráfot, amelyben a pontok fokszámának <b>összege 10</b>, és az egyik pontjának <b>fokszáma 4</b>.')), telj(SZUNET().show)] },
      { say: 'Ha az összeg 10, akkor 5 él van. A 4-es fokszámú pont már el is visz belőle négyet.', show: [bal('g', A.kor('ABCDE', 260, 185, 195, 125), { fok: true, h: 360 }), cs('g', { pont: ['A'], tone: 'red', el: ['AB', 'AC', 'AD', 'AE'] }), sor('red', '1', '10 : 2 = 5 él,   ebből 4 a 4-esé')] },
      { say: 'Marad egyetlen él, azt bárhová teheted két másik pont közé.', show: [cs('g', { el: ['CD'], tone: 'green' }), sor('green', '2', 'az 5. él bárhová mehet')] },
      { say: 'Négy él meg egy, az öt. A fokszámok: 4, 2, 2, 1, 1.', show: valasz('4 + 2 + 2 + 1 + 1 = 10 ✓') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Hat pont, csak két egyforma fokszám', steps: [
      { say: 'Rajzolj egy hatpontú gráfot, amelyben két pontnak egyenlő a fokszáma, a többi négy viszont ettől és egymástól is különbözik! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 2, '2022. október · I. rész, 9. feladat', 2, 'Rajzoljon egy olyan hatpontú gráfot, melyben <b>két pontnak egyenlő</b> a fokszáma, a többi négy fokszám viszont ettől és egymástól is <b>különbözik</b>!')), telj(SZUNET().show)] },
      { say: 'Öt különböző fokszám kell. Legyen 1, 2, 3, 4, 5, és az egyik kétszer. Az 5-ös mindenkivel össze van kötve.', show: [bal('g', A.kor('ABCDEF', 260, 185, 195, 125), { fok: true, h: 360 }), cs('g', { pont: ['A'], tone: 'red', el: ['AB', 'AC', 'AD', 'AE', 'AF'] }), sor('red', '1', '5-ös: mindenkivel')] },
      { say: 'A 4-esnek még három él kell. Az F pontot kihagyom, ő lesz az 1-es.', show: [cs('g', { pont: ['B'], tone: 'blue', el: ['BC', 'BD', 'BE'] }), sor('blue', '2', '4-es: még három él, F kimarad')] },
      { say: 'Most a C, D, E pontoknak kettő van. Ha a C-t és a D-t összekötöm, ők ketten 3-asok lesznek.', show: [cs('g', { el: ['CD'], tone: 'green' }), sor('green', '3', 'C–D összekötve')] },
      { say: 'A fokszámok: 5, 4, 3, 3, 2, 1. Csak a 3-as szerepel kétszer.', show: valasz('5, 4, <b>3, 3</b>, 2, 1 ✓') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Kiket ismer az E?', steps: [
      { say: 'Öt ember áll egy asztal körül: A, B, C, D és E. A mindenkit ismer. B nem ismeri E-t, de a többieket igen. C két embert ismer, D pedig hármat. Rajzold meg a gráfot, és mondd meg, kiket ismer az E! Állítsd meg a videót, és próbáld meg!',
        pause: 5, show: [telj(feladat(4, 2, '2020. május · I. rész, 4. feladat', 3, '<b>A</b> ismer mindenkit az asztalnál. <b>B</b> nem ismeri E-t, de a többieket ismeri. <b>C</b> két résztvevőt ismer, <b>D</b> pedig hármat. Ábrázolja az ismeretségeket gráffal, és adja meg, kiket ismer az <b>E</b>-vel jelölt személy!')), telj(SZUNET().show)] },
      { say: 'Az A mindenkivel össze van kötve.', show: [bal('g', A.kor('ABCDE', 260, 165, 195, 112), { fok: true, h: 325 }), cs('g', { pont: ['A'], tone: 'red', el: ['AB', 'AC', 'AD', 'AE'] }), sor('red', '1', 'A: mindenkivel')] },
      { say: 'A B ismeri a C-t és a D-t is.', show: [cs('g', { el: ['BC', 'BD'], tone: 'blue' }), sor('blue', '2', 'B: C és D')] },
      { say: 'A C-nek ezzel megvan a két ismerőse, ő már nem kaphat többet. A D-nek viszont még egy kell, és az csak az E lehet.', show: [cs('g', { el: ['DE'], tone: 'green' }), sor('green', '3', 'C kész (2),   D-nek még egy kell: E')] },
      { say: 'Az E ismerősei: az A és a D.', show: telj(valasz('E ismerősei: <b>A és D</b>      (gráf 2 pont, válasz 1 pont)')) },
    ] },
    // 6
    { kicker: '5. feladat', title: 'A szántóföld gráfja', steps: [
      { say: 'Az ábra egy szántóföld felosztását mutatja öt tulajdonos között. Rajzold meg a szomszédsági gráfot: két pont akkor van összekötve, ha a két területnek van közös határszakasza! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [{ ...A.abra('f', FOLD, 'szántóföld: A fent végig, alatta B és C, legalul D és E (a D átnyúlik a C alá)'), w: 580, bal: true }, { ...feladat(5, 1, '2023. május · II. rész, 18. a)', 2, 'Rajzolja fel ehhez a szántóföldhöz a <b>szomszédsági gráfot</b>! (Két terület szomszédos, ha van közös határolószakasza.)') }, SZUNET().show] },
    ] },
    // 7
    { kicker: '5. feladat', title: '5. megoldás: sorban végig a határokon', steps: [
      { say: 'Menjünk sorban! Az A alatt ott a B és a C. Ez két él.', show: [bal('g', { A: [290, 45], B: [100, 190], C: [470, 190], D: [170, 370], E: [430, 370] }, { w: 580, h: 420 }), cs('g', { el: ['AB', 'AC'] }), sor('blue', '1', 'A:   B, C')] },
      { say: 'A B szomszédja még a C és a D.', show: [cs('g', { el: ['BC', 'BD'], tone: 'green' }), sor('green', '2', 'B:   még C, D')] },
      { say: 'A C szomszédja még a D is, mert a D átnyúlik alá, és persze az E.', show: [cs('g', { el: ['CD', 'CE'], tone: 'red' }), sor('red', '3', 'C:   még D, E   – a D átnyúlik alá!')] },
      { say: 'Végül a D és az E. Összesen hét él.', show: [cs('g', { el: ['DE'], tone: 'purple' }), sor('purple', '4', 'D:   még E')] },
      { say: 'A legtöbben a C és a D közti élt hagyják ki, mert csak egy rövid szakaszon érintkeznek.', show: telj(valasz('<b>7 él</b>:   AB, AC, BC, BD, CD, CE, DE')) },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Hét pont, mindegyik foka 3?', steps: [
      { say: 'Létezik-e olyan 7 pontú gráf, amelyben minden pont fokszáma 3? Ha igen, rajzolj egyet, ha nem, indokold meg!',
        show: feladat(6, 1, '2021. október · II. rész, 14. c)', 2, 'Létezik-e olyan <b>7 pontú</b> gráf, amelyben <b>minden pont fokszáma 3</b>? (Ha válasza igen, akkor rajzoljon ilyen gráfot, ha a válasza nem, akkor válaszát indokolja.)') },
      SZUNET(),
      { say: 'Ismerős, ugye? A fokszámok összege 7-szer 3, az 21 lenne.', show: sor('indigo', '1', 'összeg:   7 · 3 = 21') },
      { say: 'Bármely gráfban a fokszámok összege páros, a 21 pedig páratlan. Tehát nincs ilyen gráf.', show: valasz('<b>Nem létezik</b>, mert a fokszámok összege mindig páros.') },
      { say: 'Az egyik pont azért jár, hogy leírod: a fokszámok összege páros. A „nincs ilyen” magában kevés!', show: pontok('a fokszámösszeg páros 1 + ezért nincs ilyen gráf 1') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'A hiányzó fokszám', steps: [
      { say: 'Egy hatpontú gráfnak hat éle van. Öt pont fokszámát ismerjük: 1, 2, 2, 3, 3. Add meg a hatodik pont fokszámát, és rajzolj egy ilyen gráfot! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(7, 2, '2024. május · II. rész, 18. a)', 4, 'Egy <b>hatpontú</b> gráfnak <b>hat éle</b> van, és öt pont fokszáma ismert: <b>1, 2, 2, 3, 3</b>. Adja meg a hatodik csúcs fokszámát, és rajzoljon fel egy ilyen gráfot!')), telj(SZUNET().show)] },
      { say: 'Hat él van, tehát a fokszámok összege 12. Az ismert öt összege 11. A hiányzó fokszám 1.', show: [bal('g', A.kor('ABCDEF', 260, 172, 195, 108), { fok: true, h: 356 }), sor('indigo', '1', '2 · 6 = 12,      12 − 11 = <b>1</b>')] },
      { say: 'Rajzoljuk meg! A két 3-ast összekötöm, és mindkettő kap egy-egy kettest és egy-egy egyest.', show: [cs('g', { el: ['AB', 'AC', 'AD', 'BE', 'BF'], tone: 'blue' }), sor('blue', '2', 'a két 3-as: A és B')] },
      { say: 'A két kettesnek hiányzik még egy él: összekötöm őket egymással.', show: [cs('g', { el: ['CE'], tone: 'green' }), sor('green', '3', 'a két 2-es: C és E')] },
      { say: 'Ez a 4 pont: kettő a fokszámért, kettő a rajzért.', show: telj(valasz('A hatodik fokszám <b>1</b>.      (összeg 1 + fokszám 1 + rajz 2 pont)')) },
    ] },
    // 10
    { kicker: '8. feladat', title: 'A jégkorongbajnokság', steps: [
      { say: 'Egy nyolccsapatos bajnokságban mindenki mindenkivel egyszer játszik. A gráf az eddig lejátszott mérkőzéseket mutatja. Az első kérdés: adj meg három csapatot, akik közül bármely kettő már játszott egymással! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [bal('n', NYOLC, { w: 560, h: 480, elek: NY_EL, r: 30, leiras: 'a nyolccsapatos bajnokság gráfja, 15 él' }), { ...feladat(8, 2, '2021. május · 16. a), b)', 6, 'A gráf az eddig lejátszott mérkőzéseket mutatja.\na) Adjon meg <b>három olyan csapatot</b>, melyek közül bármely kettő már játszott egymással!\nb) 5 fordulót már megrendeztek (fordulónként minden csapat egyet játszik). <b>Hány mérkőzés maradt el?</b>') }, SZUNET().show] },
      { say: 'Olyan három pontot keresünk, amelyek között mindhárom él megvan, vagyis egy háromszöget. Ilyen például az A, a B és az E.', show: cs('n', { el: ['AB', 'EB', 'EA'], tone: 'red', pont: ['A', 'B', 'E'] }) },
      { say: 'Van másik jó válasz is, például a B, G, H vagy az A, C, D. Egyet kell megadni.', show: valasz('a)   például <b>A, B, E</b>') },
    ] },
    // 11
    { kicker: '8. feladat', title: '8. b): hány mérkőzés maradt el?', steps: [
      { say: 'Számoljuk össze, hány mérkőzést játszottak le! Felírom minden ponthoz a fokszámát.', show: [bal('n', NYOLC, { w: 560, h: 480, elek: NY_EL, r: 30, leiras: 'ugyanaz a gráf' }), cs('n', { fok: true })] },
      { say: 'Az összeg 30, tehát 15 mérkőzést játszottak le.', show: sor('indigo', '1', 'összeg 30   ⟶   30 : 2 = 15 mérkőzés volt') },
      { say: 'Mennyinek kellett volna lennie? Egy fordulóban a 8 csapat 4 mérkőzést játszik. Öt forduló alatt ez 20.', show: sor('indigo', '2', '5 forduló:   5 · 4 = 20 mérkőzés lett volna') },
      { say: '20 mínusz 15, az 5. Öt mérkőzés maradt el.', show: valasz('b)   20 − 15 = <b>5</b> maradt el') },
      { say: 'Vigyázz, nem a teljes bajnokságból, a 28-ból kell kivonni, hanem az öt fordulóból!', show: jegyzet('Nem 28-ból! Csak 5 forduló volt.') },
      { say: 'Az a) 2 pont, a b) 4 pont.', show: telj(pontok('a) 2   ·   b) összeg 30: 1 + 15 meccs: 1 + 20 meccs: 1 + eredmény 1')) },
    ] },
    // 12
    { kicker: '9. feladat', title: 'Számok gráfja', steps: [
      { say: 'Egy ötpontú gráf pontjaihoz a 2, 3, 4, 5, 6 számokat írjuk. Két pontot akkor köt össze él, ha a két szám relatív prím, vagyis az 1-en kívül nincs közös osztójuk. Mennyi a fokszámok összege? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(9, 2, '2026. október · II. rész, 14. d)', 4, 'Egy ötpontú gráf pontjaihoz a <b>2; 3; 4; 5; 6</b> számokat írjuk. Két pontot pontosan akkor köt össze él, ha a két szám <b>relatív prím</b>. Mennyi ebben a gráfban a fokszámok összege?')), telj(SZUNET().show)] },
      { say: 'Sorban! A 2 párja a 3 és az 5.', show: [bal('g', A.kor(['2', '3', '4', '5', '6'], 260, 165, 195, 112), { fok: true, h: 325 }), cs('g', { el: ['23', '25'] }), sor('blue', '1', '2:   3 és 5')] },
      { say: 'A 3 párja még a 4 és az 5. A 6 nem, mert a 3 mindkettőt osztja.', show: [cs('g', { el: ['34', '35'], tone: 'green' }), sor('green', '2', '3:   még 4 és 5   (6 nem!)')] },
      { say: 'A 4 párja még az 5, az 5-é pedig a 6.', show: [cs('g', { el: ['45', '56'], tone: 'purple' }), sor('purple', '3', '4:   még 5      5:   még 6')] },
      { say: 'Hat él van, a fokszámok összege 12. Ellenőrzés: 2 meg 3 meg 2 meg 4 meg 1, az is 12.', show: telj(valasz('6 él   ⟶   a fokszámok összege <b>12</b>')) },
    ] },
    // 13
    { kicker: 'Vizsgatipp', title: 'Mire figyelj a gráfos feladatoknál?', steps: [
      { say: 'Nézzük, mit tanultunk! Rajzolásnál kezdd a legnagyobb fokszámmal.', show: sor('green', '1', 'rajz: a <b>legnagyobb</b> fokszámmal kezdj') },
      { say: 'A kész rajz mellé írd oda a fokszámokat! Így te is ellenőrzöd, és a javító is rögtön látja.', show: sor('blue', '2', 'írd oda a fokszámokat a pontokhoz') },
      { say: 'Ha azt írod, hogy nincs ilyen gráf, mindig indokold!', show: sor('red', '3', '„Nincs ilyen” ⟶ <b>indokolni</b> kell!') },
      { say: 'A szöveges feladatnál pedig döntsd el, mi a pont és mi az él.', show: sor('purple', '4', 'szöveg: mi a pont, mi az él?') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, kilenc feladat, 27 pont! Jöjjön a házi kihívás: köss össze öt pontot úgy, hogy minden fokszám 2 vagy 3 legyen!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 1, forras: '2020. október · II. rész, 17. a)', pont: 2, html: 'Az A, B, C, D és E pontok egy gráf csúcsai. Egészítse ki élekkel az ábrát úgy, hogy a kapott gráfban minden csúcs fokszáma <b>2 vagy 3</b> legyen!' } },
      { say: 'Segítségül: mi történik, ha egyszerűen körbekötöd az öt pontot?', show: jegyzet('Kösd körbe az öt pontot! Mennyi lesz a fokszám?') },
      { say: 'Plusz kérdés: lehet-e úgy rajzolni, hogy pontosan öt darab 3-as legyen? Erre már tudod a választ!', show: sor('amber', '➕', 'Lehet mind az öt fokszám 3?   Miért nem?') },
      { say: 'Ezzel a gráfok alapjai a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a gráfok! 💪') },
    ] },
  ],
};
