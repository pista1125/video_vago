// Érettségi · 3. Számok és számelmélet · 3.1 Oszthatóság, prímek, LNKO és LKKT · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból. Párja: ../tananyag. Hangfájlok: 02 … 18.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, SZUNET } = require('../../../../engine/elemek');
const { ket, harom } = require('../../../../engine/halmazabra');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// létrák: a bal oszlopban, kezdetben csak a felbontandó szám látszik
const LETRA = (id, L, leiras, o = {}) => ({ ...A.abra(id, A.letra(L, { m: 50, ...o }), leiras), w: o.w || 340, bal: true });
const KETL = (id, L1, L2, leiras, o = {}) => ({ ...A.abra(id, A.ketLetra(L1, L2, { m: 44, koz: 90, ...o }), leiras), w: o.w || 560, bal: true });
// egy létra sorainak megjelenítése: lepes('a_', 5) -> ['a_v', 'a_d0', 'a_n1+a_d1', …, 'a_n5']
const lepes = (p, n) => [p + 'v', p + 'd0', ...Array.from({ length: n - 2 }, (_, i) => `${p}n${i + 1}+${p}d${i + 1}`), `${p}n${n - 1}`];

const L72 = [[72, 2], [36, 2], [18, 2], [9, 3], [3, 3], [1]], L96 = [[96, 2], [48, 2], [24, 2], [12, 2], [6, 2], [3, 3], [1]];
const L1896 = [[1896, 2], [948, 2], [474, 2], [237, 3], [79, 79], [1]], L1956 = [[1956, 2], [978, 2], [489, 3], [163, 163], [1]];

// 2021. május 3.: A = kétjegyű páros, B = 40-nél kisebb, 3-mal osztható pozitív számok (a sok elem miatt kézzel elrendezve)
function vennParos() {
  const v = ket({ id: 'p', u: 'pozitív egészek', nevek: ['A', 'B'], });
  const it = (x, y, s) => ({ v: String(s), x, y, size: 54 });
  v.items = [it(420, 180, 10), it(500, 180, 14), it(580, 180, 16), it(430, 300, 20), it(510, 300, '…'), it(590, 300, 98),
    it(770, 190, 12), it(840, 190, 18), it(910, 190, 24), it(805, 295, 30), it(875, 295, 36),
    it(1130, 150, 3), it(1210, 150, 6), it(1290, 150, 9), it(1140, 240, 15), it(1230, 240, 21), it(1320, 240, 27), it(1170, 330, 33), it(1260, 330, 39)];
  return v;
}

module.exports = {
  id: 'erettsegi_3_1_oszthatosag_feladatmegoldas',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Oszthatóság – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad a prímtényezős felbontást, az LNKO-t és az LKKT-t. Most kilenc igazi érettségi feladat jön, összesen 30 pontért!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül! Utána nézzük meg együtt.',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Először rövid, kétpontos feladatok jönnek, aztán halmazok oszthatósággal, egy ismétlődő beosztás, és végül a hosszabb feladatok: közös osztók, csomagolás és egy háromkörös halmazábra.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'LKKT, felbontás, LNKO', szo: 'rövid' }, { html: 'Halmazok oszthatósággal', szo: 'halmazok' },
        { html: 'Ismétlődés, maradék', szo: 'beosztás' }, { html: 'Hosszabb feladatok', szo: 'hosszabb' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.1', title: 'Oszthatóság – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A 12 és a 20 legkisebb közös többszöröse', steps: [
      { say: 'Bemelegítésnek: add meg a 12 és a 20 legkisebb közös többszörösét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [KETL('k', [[12, 2], [6, 2], [3, 3], [1]], [[20, 2], [10, 2], [5, 5], [1]], 'a 12 és a 20 létrája', { m: 50, w: 480 }),
          feladat(1, 1, '2025. május · I. rész, 2. feladat', 2, 'Adja meg a 12 és a 20 <b>legkisebb közös többszörösét</b>!'), SZUNET().show] },
      { say: 'Felbontom mindkettőt. 12 egyenlő 2 a négyzeten szorozva 3-mal, 20 egyenlő 2 a négyzeten szorozva 5-tel.',
        show: [cs('k', { mutat: [...lepes('a_', 4), ...lepes('b_', 4)] }), sor('blue', '1', '12 = 2<sup>2</sup> · 3        20 = 2<sup>2</sup> · 5')] },
      { say: 'LKKT: minden prím, a nagyobb kitevővel. 2 a négyzeten, a 3 és az 5. Ez 4-szer 3-szor 5, vagyis 60.',
        show: [cs('k', { szin: [['a_d0+a_d1', 'sarga'], ['a_d2', 'zold'], ['b_d2', 'lila']] }), valasz('LKKT(12; 20) = 2<sup>2</sup> · 3 · 5 = <b>60</b>')] },
      { say: 'Gyors ellenőrzés: a 20 többszörösei 20, 40, 60. Az első, amelyik 12-vel is osztható, a 60. Itt csak a végeredményt kérik, ez 2 pont.',
        show: pontok('60 → 2 pont   (ellenőrzés: 20, 40, <b>60</b> – ez osztható 12-vel)') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Az 1848 prímtényezős felbontása', steps: [
      { say: 'Add meg az 1848 prímtényezős felbontását! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [LETRA('l', [[1848, 2], [924, 2], [462, 2], [231, 3], [77, 7], [11, 11], [1]], 'az 1848 prímtényezős felbontása létrával', { w: 380 }),
          feladat(2, 1, '2023. október · I. rész, 1. feladat', 2, 'Adja meg az <b>1848</b> prímtényezős felbontását!'), SZUNET().show] },
      { say: 'Páros: 2, marad 924. Megint páros: 2, marad 462. Még egyszer 2, marad 231.',
        show: cs('l', { mutat: ['v', 'd0', 'n1+d1', 'n2+d2', 'n3'] }) },
      { say: 'A 231 páratlan, de a jegyek összege 6, tehát 3-mal osztható: marad 77. A 77 egyenlő 7-szer 11, és a 11 prím.',
        show: [cs('l', { mutat: ['d3', 'n4+d4', 'n5+d5', 'n6'] }), sor('blue', '1', '231: 2 + 3 + 1 = 6 → 3-mal osztható      77 = 7 · 11')] },
      { say: 'Három 2-es, egy 3-as, egy 7-es és egy 11-es.',
        show: [cs('l', { szin: [['d0+d1+d2', 'sarga'], ['d3', 'zold'], ['d4', 'lila'], ['d5', 'kek']] }), valasz('1848 = 2<sup>3</sup> · 3 · 7 · 11')] },
      { say: 'Ellenőrizd visszaszorzással: 8-szor 3 az 24, 24-szer 7 az 168, és 168-szor 11 az 1848. A 2 pont csak a teljes, helyes felbontásért jár.',
        show: pontok('2 pont   (ellenőrzés: 8 · 3 · 7 · 11 = 1848 ✓)') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'A 420 és az 504 legnagyobb közös osztója', steps: [
      { say: 'Add meg a 420 és az 504 legnagyobb közös osztóját! Itt azt is kérik, hogy részletezd a megoldást. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [KETL('k', [[420, 2], [210, 2], [105, 3], [35, 5], [7, 7], [1]], [[504, 2], [252, 2], [126, 2], [63, 3], [21, 3], [7, 7], [1]], 'a 420 és az 504 létrája'),
          feladat(3, 1, '2023. május · I. rész, 5. feladat', 3, 'Adja meg a <b>420</b> és az <b>504</b> legnagyobb közös osztóját! Megoldását részletezze!'), SZUNET().show] },
      { say: 'A 420: kétszer 2, aztán 3, 5 és 7. Tehát 2 a négyzeten szorozva 3-mal, 5-tel és 7-tel.',
        show: [cs('k', { mutat: lepes('a_', 6) }), sor('blue', '1', '420 = 2<sup>2</sup> · 3 · 5 · 7')] },
      { say: 'Az 504: háromszor 2, kétszer 3, és a végén a 7. Tehát 2 a köbön, 3 a négyzeten, szorozva 7-tel.',
        show: [cs('k', { mutat: lepes('b_', 7) }), sor('purple', '2', '504 = 2<sup>3</sup> · 3<sup>2</sup> · 7')] },
      { say: 'Közös prímek, a kisebb kitevővel: 2 a négyzeten, a 3 és a 7. Ez 4-szer 3-szor 7, vagyis 84.',
        show: [cs('k', { szin: [['a_d0+a_d1+b_d0+b_d1', 'sarga'], ['a_d2+b_d3', 'zold'], ['a_d4+b_d5', 'lila']] }), valasz('LNKO(420; 504) = 2<sup>2</sup> · 3 · 7 = <b>84</b>')] },
      { say: 'Mindkét felbontás 1-1 pont, az eredmény is 1. A „részletezze” azt jelenti: a felbontások nélkül csak az eredményért kapsz pontot.',
        show: pontok('420 felbontása 1 + 504 felbontása 1 + LNKO 1') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Páros és 3-mal osztható', steps: [
      { say: 'Legyen A a pozitív, kétjegyű páros számok halmaza, B pedig a 40-nél kisebb, 3-mal osztható pozitív számok halmaza. Add meg az A metszet B halmazt! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 1, '2021. május · I. rész, 3. feladat', 2, 'Legyen A a <b>pozitív, kétjegyű páros</b> számok halmaza, és B pedig a <b>40-nél kisebb, 3-mal osztható</b> pozitív számok halmaza.\nElemei felsorolásával adja meg az <b>A ∩ B</b> halmazt!')), telj(SZUNET().show)] },
      { say: 'Írjuk fel mindkét halmazt! A kétjegyű párosok 10-től 98-ig tartanak. A 3-mal oszthatók: 3, 6, 9, és így tovább, egészen 39-ig.',
        show: sor('blue', '1', 'A = {10; 12; 14; …; 98}        B = {3; 6; 9; 12; …; 36; 39}') },
      { say: 'A metszetbe az kerül, ami kétjegyű, páros, és 3-mal is osztható. Ez éppen a 6-tal osztható kétjegyű számok, 40 alatt.',
        show: sor('purple', '2', 'páros és 3-mal osztható = <b>6-tal</b> osztható') },
    ] },
    // 6
    { kicker: '4. feladat', title: '4. megoldás: a halmazábra', steps: [
      { say: 'Nézzük halmazábrán! Az A-ba a kétjegyű párosok kerülnek.',
        show: [vennParos(), cs('p', { put: [0, 1, 2, 3, 4, 5] }), sor('blue', '⚬', 'A: pozitív, kétjegyű páros      B: 40-nél kisebb, 3-mal osztható')] },
      { say: 'A B-be a 3-mal osztható számok 40 alatt. Figyeld a 6-ot: páros, de nem kétjegyű, ezért csak B-be kerül.',
        show: cs('p', { put: [11, 12, 13, 14, 15, 16, 17, 18] }) },
      { say: 'Középen a közösek: 12, 18, 24, 30 és 36.',
        show: [cs('p', { put: [6, 7, 8, 9, 10], shade: 'A∩B', tone: 'amber' }), valasz('A ∩ B = {<b>12; 18; 24; 30; 36</b>}')] },
      { say: 'Ez 2 pont. A leggyakoribb hiba, hogy a 6 is bekerül. A 6 nem kétjegyű!',
        show: pontok('2 pont   –   a <b>6 nem kétjegyű</b>, nem eleme A-nak!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Prímek és a 3-mal nem oszthatók', steps: [
      { say: 'A pozitív egészek két részhalmaza: A a 12-nél kisebb prímek, B a 3-mal nem osztható egyjegyű számok. Add meg az A, a B, az A metszet B és a B mínusz A halmazt! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2022. október · I. rész, 1. feladat', 4, 'Adott a pozitív egész számok halmazának két részhalmaza:\nA = {<b>12-nél kisebb prímszámok</b>},   B = {<b>3-mal nem osztható egyjegyű számok</b>}.\nElemei felsorolásával adja meg az A, a B, az A ∩ B és a B \\ A halmazokat!')), telj(SZUNET().show)] },
      { say: 'A 12-nél kisebb prímek: 2, 3, 5, 7, 11. Az 1 nem prím, ezért nincs benne!',
        show: sor('blue', '1', 'A = {2; 3; 5; 7; 11}      (az 1 nem prím!)') },
      { say: 'Az egyjegyű pozitív számok 1-től 9-ig. Ebből kihúzom a 3-at, a 6-ot és a 9-et. Az 1 viszont benne marad, mert nem osztható 3-mal!',
        show: sor('purple', '2', 'B = {1; 2; <s>3</s>; 4; 5; <s>6</s>; 7; 8; <s>9</s>} = {1; 2; 4; 5; 7; 8}') },
    ] },
    // 8
    { kicker: '5. feladat', title: '5. megoldás: metszet és különbség', steps: [
      { say: 'Rakjuk be őket a halmazábrába! Közös a 2, az 5 és a 7. Csak A-ban van a 3 és a 11. Csak B-ben az 1, a 4 és a 8.',
        show: [ket({ id: 'v', u: 'pozitív egészek', ertek: { ab: [2, 5, 7], a: [3, 11], b: [1, 4, 8] }, size: 64 }),
          cs('v', { put: [0, 1, 2, 3, 4, 5, 6, 7] }), sor('indigo', '⚬', 'A: 12-nél kisebb prímek      B: 3-mal nem osztható egyjegyűek')] },
      { say: 'A metszet a középső rész: 2, 5, 7.',
        show: [cs('v', { shade: 'A∩B', tone: 'amber' }), sor('blue', '∩', 'A ∩ B = {2; 5; 7}')] },
      { say: 'B mínusz A: ami B-ben van, de A-ban nincs. Ez az 1, a 4 és a 8.',
        show: [cs('v', { shade: 'B\\A', tone: 'purple' }), sor('purple', '\\', 'B \\ A = {1; 4; 8}')] },
      { say: 'Mind a négy halmaz egy-egy pontot ér. Az 1-nél figyelj kétszer: A-ban nincs benne, B-ben viszont igen.',
        show: pontok('A: 1 + B: 1 + A ∩ B: 1 + B \\ A: 1   –   az <b>1</b> nem prím, de 3-mal sem osztható!') },
    ] },
    // 9
    { kicker: '6. feladat', title: 'A biztonsági őr', steps: [
      { say: 'Egy biztonsági őr 4 napot dolgozik, utána 2 napot pihen, és ez így megy tovább. Január 1-jén kezdett dolgozni. Az év 100. napján dolgozik vagy pihen? Indokolni is kell! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 2, '2021. október · I. rész, 9. feladat', 3, 'Egy biztonsági őr először <b>4</b> egymás utáni napon dolgozik, utána <b>2</b> napot pihen, majd újra 4 nap munka és 2 pihenőnap következik, és így tovább. Ha az őr január 1-jén kezdett dolgozni, akkor az év <b>100. napján</b> dolgozik vagy pihen? Válaszát indokolja!')), telj(SZUNET().show)] },
      { say: 'A beosztás 6 naponként ismétlődik: 4 munkanap, 2 pihenőnap.',
        show: [A.abra('h', A.kartyak(['💼', '💼', '💼', '💼', '😴', '😴'], { idx: ['1', '2', '3', '4', '5', '6'], s: 130, m: 70 }), 'egy 6 napos ciklus: 4 munkanap, 2 pihenőnap'), sor('blue', '1', 'a ciklus 6 nap:   💼 💼 💼 💼 😴 😴')] },
      { say: 'Osszuk el a 100-at 6-tal maradékosan! 16-szor 6 az 96, a maradék 4. A 96. napon ér véget a 16. ciklus.',
        show: sor('purple', '2', '100 = 16 · 6 + <b>4</b>') },
      { say: 'A 100. nap tehát egy új ciklus 4. napja. Az pedig munkanap.',
        show: [cs('h', { szin: [['b3', 'sarga']] }), valasz('A 100. napon az őr <b>dolgozik</b>.')] },
      { say: 'A maradék 2 pont, a válasz 1. Vigyázz: ha a maradék 0 jönne ki, az nem az első nap, hanem a 6., vagyis pihenő!',
        show: pontok('maradék 4 → 2 pont + dolgozik → 1 pont   (a 0 maradék a 6. nap!)') },
    ] },
    // 10
    { kicker: '7. feladat', title: '1896 és 1956', steps: [
      { say: 'Írd fel az 1896 és az 1956 prímtényezős felbontását, és add meg az összes közös pozitív osztójukat! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [KETL('k', L1896, L1956, 'az 1896 és az 1956 létrája', { w: 580 }),
          feladat(7, 2, '2024. május · II. rész, 13. b)', 5, 'Írja fel az <b>1896</b> és az <b>1956</b> prímtényezős felbontását, és adja meg az 1896 és az 1956 <b>összes közös (pozitív) osztóját</b>!'), SZUNET().show] },
      { say: 'Az 1896: háromszor 2, aztán 3, és marad 79.',
        show: cs('k', { mutat: lepes('a_', 6) }) },
      { say: 'Prím-e a 79? A négyzetgyöke kisebb 9-nél. Sem a 2, sem a 3, sem az 5, sem a 7 nem osztja, tehát prím.',
        show: sor('blue', '1', '1896 = 2<sup>3</sup> · 3 · 79      (79: √79 &lt; 9, a 2, 3, 5, 7 nem osztja)') },
      { say: 'Az 1956: kétszer 2, aztán 3, és marad 163. A 163 négyzetgyöke kisebb 13-nál, és a 2, 3, 5, 7, 11 egyike sem osztja: ez is prím.',
        show: [cs('k', { mutat: lepes('b_', 5) }), sor('purple', '2', '1956 = 2<sup>2</sup> · 3 · 163      (163: √163 &lt; 13, prím)')] },
    ] },
    // 11
    { kicker: '7. feladat', title: '7. megoldás: az összes közös osztó', steps: [
      { say: 'A közös prímek a kisebb kitevővel: 2 a négyzeten és a 3. A legnagyobb közös osztó tehát 12.',
        show: [KETL('m', L1896, L1956, 'a két létra, a közös prímek kiemelve', { lathato: true, w: 580 }), cs('m', { szin: [['a_d0+a_d1+b_d0+b_d1', 'sarga'], ['a_d3+b_d2', 'zold']] }),
          sor('green', '1', 'LNKO = 2<sup>2</sup> · 3 = 12')] },
      { say: 'De nem csak a legnagyobbat kérdezik, hanem az összeset! Minden közös osztó a 12 osztója. Keressük párokban: 1-szer 12, 2-szer 6, 3-szor 4.',
        show: sor('purple', '2', 'a 12 osztópárjai:   1 · 12    2 · 6    3 · 4') },
      { say: 'Az összes közös osztó: 1, 2, 3, 4, 6 és 12.',
        show: valasz('Közös osztók: <b>1, 2, 3, 4, 6, 12</b>') },
      { say: 'A két felbontás 1-1 pont, a közös osztók 3 pont. Egy hiányzó osztóért már csak 2 pontot kapsz. Az 1-et és a 12-t se hagyd ki!',
        show: telj(pontok('1896: 1 + 1956: 1 + közös osztók: 3   (egy hiba: 2, két-három hiba: 1 pont)')) },
    ] },
    // 12
    { kicker: '8. feladat', title: 'Linzerek egyforma csomagokban', steps: [
      { say: 'Emese 72 lekváros és 96 csokis linzerből egyforma összetételű csomagokat állít össze. Minden csomagba ugyanannyi lekvárosat és ugyanannyi csokisat tesz, és az összes süteményt felhasználja. Legfeljebb hány csomagot állíthat össze? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(8, 2, '2024. október · II. rész, 16. c)', 4, 'Emese <b>72</b> darab lekváros és <b>96</b> darab csokis linzerből egyforma összetételű csomagokat állít össze az iskolai vásárra: mindegyik csomagba azonos számú lekváros linzert tesz, és mindegyik csomagba azonos számú csokis linzert tesz úgy, hogy az összes süteményt felhasználja.\nLegfeljebb <b>hány csomagot</b> állíthat össze így Emese?')), telj(SZUNET().show)] },
      { say: 'Ha minden csomagban ugyanannyi lekváros van, és mind elfogy, akkor a csomagok száma osztója a 72-nek. Ugyanígy a 96-nak is. Közös osztó kell, a lehető legnagyobb: LNKO.',
        show: sor('blue', '1', 'csomagok száma | 72  és  | 96   →   legfeljebb: <b>LNKO(72; 96)</b>') },
    ] },
    // 13
    { kicker: '8. feladat', title: '8. megoldás: LNKO(72; 96)', steps: [
      { say: 'Bontsuk fel mindkettőt! 72 egyenlő 2 a köbön szorozva 3 a négyzeten.',
        show: [KETL('k', L72, L96, 'a 72 és a 96 létrája', { w: 480 }), cs('k', { mutat: lepes('a_', 6) }), sor('blue', '1', '72 = 2<sup>3</sup> · 3<sup>2</sup>')] },
      { say: 'A 96: ötször 2, és egy 3-as. 96 egyenlő 2 az ötödiken szorozva 3-mal.',
        show: [cs('k', { mutat: lepes('b_', 7) }), sor('purple', '2', '96 = 2<sup>5</sup> · 3')] },
      { say: 'Közös prímek, kisebb kitevővel: 2 a köbön és a 3. Ez 8-szor 3, vagyis 24.',
        show: [cs('k', { szin: [['a_d0+a_d1+a_d2+b_d0+b_d1+b_d2', 'sarga'], ['a_d3+b_d5', 'zold']] }), valasz('Legfeljebb <b>24</b> csomag   (mindegyikben 3 lekváros és 4 csokis)')] },
      { say: 'Az LNKO felismerése 1 pont, a két felbontás 1-1, a válasz 1. Ha csak annyit írsz, hogy 24, indoklás nélkül, akkor csak 2 pontot kapsz!',
        show: telj(pontok('LNKO felismerése 1 + 72: 1 + 96: 1 + válasz 1   (indoklás nélkül csak 2 pont)')) },
    ] },
    // 14
    { kicker: '9. feladat', title: 'Háromkörös halmazábra', steps: [
      { say: 'Az utolsó feladat 2026 októberéből. Az alaphalmaz a pozitív egészek. A a 2-vel, B a 3-mal, C a 4-gyel osztható számok. Az a) részben írd be a halmazábrába az 1001-et, az 1848-at és a 2026-ot! A c) részben satírozd be azt a részt, amelyik biztosan üres! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(9, 2, '2026. október · II. rész, 14. a), c)', 5, 'Legyen a H alaphalmaz a pozitív egész számok halmaza, A, B és C pedig a H alábbi részhalmazai.\nA = {<b>2-vel</b> osztható számok},   B = {<b>3-mal</b> osztható számok},   C = {<b>4-gyel</b> osztható számok}\na) Írja be a következő három számot a halmazábra megfelelő helyére: <b>1001, 1848, 2026</b>.\nc) Satírozza be a halmazábrán azt a részhalmazt, amely <b>üres halmaz</b>!')), telj(SZUNET().show)] },
    ] },
    // 15
    { kicker: '9. feladat', title: '9. a): hová kerül a három szám?', steps: [
      { say: 'Minden számnál három kérdés: osztható-e 2-vel, 3-mal, 4-gyel? Az 1001 páratlan, a jegyeinek összege 2, ez sem jó. Egyikbe sem kerül: a körökön kívülre írom.',
        show: [harom({ id: 'h', u: 'H', cimkek: ['A (2)', 'B (3)', 'C (4)'], ertek: { ki: 1001, abc: 1848, a: 2026 }, size: 58 }), cs('h', { put: [0] }), sor('blue', '1', '1001:   2 ✗   3 ✗ (jegyösszeg 2)   4 ✗   →   kívül')] },
      { say: 'Az 1848 páros, a jegyösszege 21, és a 48 osztható 4-gyel. Mindhárom teljesül: a közepére kerül.',
        show: [cs('h', { put: [1] }), sor('green', '2', '1848:   2 ✓   3 ✓ (jegyösszeg 21)   4 ✓ (48)   →   középre')] },
      { say: 'A 2026 páros, de a jegyösszege 10, és a 26 nem osztható 4-gyel. Csak A-ba kerül.',
        show: [cs('h', { put: [2] }), sor('purple', '3', '2026:   2 ✓   3 ✗ (jegyösszeg 10)   4 ✗ (26)   →   csak A')] },
      { say: 'Mindhárom szám helye 1-1 pont.',
        show: pontok('a)   számonként 1 pont = 3 pont') },
    ] },
    // 16
    { kicker: '9. feladat', title: '9. c): melyik rész üres?', steps: [
      { say: 'Most a c) rész. Gondold végig: ha egy szám osztható 4-gyel, akkor 2-vel is osztható? Persze, hiszen a 4 is páros!',
        show: [harom({ id: 'u', u: 'H', cimkek: ['A (2)', 'B (3)', 'C (4)'], ertek: {} }), sor('blue', '1', '4 | n   ⟹   2 | n:   minden C-beli szám A-ban is benne van')] },
      { say: 'Tehát a C-nek az a része, amely kilóg az A-ból, biztosan üres. Ezt kell besatírozni, a B-be eső darabjával együtt.',
        show: [cs('u', { shade: 'C\\A', tone: 'purple' }), valasz('Üres:  <b>C \\ A</b>   (a C-nek az A-n kívüli része)')] },
      { say: 'Ez 2 pont. Ha egy tartományt kihagysz, vagy egyet tévesen satírozol be, akkor 1 pont jár. A feladat b) része C mínusz B volt, a d) részét, a gráfot pedig a gráfos videóban már megoldottuk.',
        show: pontok('c)   2 pont   (egy hiba: 1 pont)') },
    ] },
    // 17
    { kicker: 'Vizsgatipp', title: 'Mire figyelj az oszthatósági feladatoknál?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig írd le a prímtényezős felbontást. Ha részletezni kell, enélkül elvész a pont.',
        show: sor('green', '1', 'írd le a <b>felbontást</b> – erre jár a pont') },
      { say: 'Ellenőrizz visszaszorzással, és nézd meg, hogy az utolsó tényező tényleg prím-e: a négyzetgyökéig próbálgasd.',
        show: sor('blue', '2', 'ellenőrzés: visszaszorzás, prímteszt √n-ig') },
      { say: 'A szöveges feladatnál döntsd el: szétosztás egyforma részekre, akkor LNKO. Újra együtt, akkor LKKT.',
        show: sor('purple', '3', 'egyforma részek → <b>LNKO</b>      újra együtt → <b>LKKT</b>') },
      { say: 'Halmazos feladatnál számonként vizsgáld meg minden feltételt. És vigyázz az 1-gyel: nem prím, de 3-mal sem osztható.',
        show: sor('red', '4', 'halmazok: minden számot minden feltételre!   az 1 nem prím') },
      { say: 'Oszthatósági feladat volt még néhány, amelyet más videóban már megoldottunk: a halmazos és logikás videókban, a gráfos videóban és az összeszámlálásnál.',
        show: jegyzet('Már láttad: 2020. máj. 5. (1.3) · 2022. máj. 18. d), 2024. okt. 8. (2.1) · 2026. máj. 14. a), d) (1.1, 1.4) · 2026. okt. 14. d) (2.4)') },
    ] },
    // 18
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, kilenc feladat, 30 pont! Jöjjön a házi kihívás: mutasd meg, hogy a 24 faktoriális osztható 10 000-rel!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: '2021. október · II. rész, 18. d)', pont: 3, html: 'A 24 bejelentkező személyt a képernyőn 24!-féleképpen lehet elrendezni.\nMutassa meg, hogy a <b>24!</b> osztható <b>10 000</b>-rel!' } },
      { say: 'Segítség: a 10 000 egyenlő 2 a negyediken szorozva 5 a negyedikennel. Hány 5-ös tényezőt találsz a 24 faktoriálisban?',
        show: jegyzet('10 000 = 2<sup>4</sup> · 5<sup>4</sup>.   Keresd meg az 5-ös tényezőket az 1 · 2 · 3 · … · 24 szorzatban!') },
      { say: 'Plusz kérdés: hány nullára végződik a 24 faktoriális?',
        show: sor('amber', '➕', 'Hány nullára végződik a 24! ?') },
      { say: 'Ezzel az oszthatóság a zsebedben van. Ügyes voltál, szia!',
        show: eredmeny('Megvan az oszthatóság! 💪') },
    ] },
  ],
};
